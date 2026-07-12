import { useCallback, useEffect, useRef, useState } from "react";
import { FenwickTree } from "@/utils/fenwickTree";

export interface VirtualItem {
  index: number;
  start: number;
  size: number;
}

export interface UseVirtualizerOptions {
  count: number;
  itemSize: number | ((index: number) => number);
  overscan?: number;
  scrollElementRef: React.RefObject<HTMLElement | null>;
}

export interface UseVirtualizerResult {
  virtualItems: VirtualItem[];
  totalSize: number;
  /** Feed a rendered row's real measured height back into the cache. No-op in fixed-size mode. */
  measureElement: (index: number, el: Element | null) => void;
}

interface VariableSizeState {
  fenwick: FenwickTree;
  sizeCache: Map<number, number>;
  builtForCount: number;
}

function buildVariableSizeState(
  count: number,
  estimate: (index: number) => number,
): VariableSizeState {
  const values = new Array<number>(count);
  for (let i = 0; i < count; i += 1) values[i] = estimate(i);
  return {
    fenwick: FenwickTree.fromValues(values),
    sizeCache: new Map(),
    builtForCount: count,
  };
}

export function useVirtualizer(
  options: UseVirtualizerOptions,
): UseVirtualizerResult {
  const { count, itemSize, scrollElementRef } = options;
  const overscan = options.overscan ?? 3;
  const isVariable = typeof itemSize === "function";

  const [scrollOffset, setScrollOffset] = useState(0);
  const [viewportSize, setViewportSize] = useState(0);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const el = scrollElementRef.current;
    if (!el) return;

    setViewportSize(el.clientHeight);
    setScrollOffset(el.scrollTop);

    const handleScroll = () => {
      if (frameRef.current !== null) return;
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;
        setScrollOffset(el.scrollTop);
      });
    };

    const resizeObserver = new ResizeObserver(() => {
      setViewportSize(el.clientHeight);
    });
    resizeObserver.observe(el);
    el.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      el.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [scrollElementRef]);

  // Variable-height measurement cache. A Fenwick tree over item sizes gives
  // O(log n) offset lookups at 1M-item scale instead of an O(n) prefix-sum
  // walk per render. The tree/cache live in state (not a ref) so render can
  // read them directly; a mirror ref is updated in an effect purely so the
  // ResizeObserver callback (which fires outside render) can reach the
  // latest instance without going stale.
  const [initialVariableState, setVariableState] =
    useState<VariableSizeState | null>(() =>
      isVariable
        ? buildVariableSizeState(count, itemSize as (index: number) => number)
        : null,
    );
  let variableState = initialVariableState;

  if (
    isVariable &&
    (variableState === null || variableState.builtForCount !== count)
  ) {
    const next = buildVariableSizeState(
      count,
      itemSize as (index: number) => number,
    );
    setVariableState(next);
    variableState = next;
  } else if (!isVariable && variableState !== null) {
    setVariableState(null);
    variableState = null;
  }

  const variableStateRef = useRef<VariableSizeState | null>(variableState);
  useEffect(() => {
    variableStateRef.current = variableState;
  }, [variableState]);

  const elementIndex = useRef<WeakMap<Element, number>>(new WeakMap());
  const measureObserverRef = useRef<ResizeObserver | null>(null);

  useEffect(() => {
    if (!isVariable) return undefined;

    measureObserverRef.current = new ResizeObserver((entries) => {
      const current = variableStateRef.current;
      const estimate = itemSize as (index: number) => number;
      if (!current) return;

      let changed = false;
      for (const entry of entries) {
        const index = elementIndex.current.get(entry.target);
        if (index === undefined) continue;

        const measured =
          entry.borderBoxSize?.[0]?.blockSize ??
          entry.target.getBoundingClientRect().height;
        const previous = current.sizeCache.get(index) ?? estimate(index);

        if (measured !== previous) {
          current.fenwick.update(index, measured - previous);
          current.sizeCache.set(index, measured);
          changed = true;
        }
      }
      if (changed) setVariableState({ ...current });
    });

    return () => {
      measureObserverRef.current?.disconnect();
      measureObserverRef.current = null;
    };
  }, [isVariable, itemSize]);

  const measureElement = useCallback((index: number, el: Element | null) => {
    const observer = measureObserverRef.current;
    if (!el || !observer) return;
    elementIndex.current.set(el, index);
    observer.observe(el);
  }, []);

  if (count === 0) {
    return { virtualItems: [], totalSize: 0, measureElement };
  }

  if (!isVariable) {
    const size = itemSize as number;
    if (size <= 0) {
      return { virtualItems: [], totalSize: count * size, measureElement };
    }

    const totalSize = count * size;
    const startIndex = Math.max(0, Math.floor(scrollOffset / size) - overscan);
    const visibleCount = Math.ceil(viewportSize / size) + overscan * 2;
    const endIndex = Math.min(count - 1, startIndex + visibleCount);

    const virtualItems: VirtualItem[] = [];
    for (let index = startIndex; index <= endIndex; index += 1) {
      virtualItems.push({ index, start: index * size, size });
    }
    return { virtualItems, totalSize, measureElement };
  }

  const { fenwick, sizeCache } = variableState!;
  const estimate = itemSize as (index: number) => number;
  const totalSize = fenwick.total();
  const anchorIndex = fenwick.findIndexForOffset(Math.max(0, scrollOffset));
  const startIndex = Math.max(0, anchorIndex - overscan);
  const viewportEnd = scrollOffset + viewportSize;

  const virtualItems: VirtualItem[] = [];
  let start = fenwick.prefixSum(startIndex);
  let overscanRemaining = overscan;
  for (let index = startIndex; index < count; index += 1) {
    const size = sizeCache.get(index) ?? estimate(index);
    virtualItems.push({ index, start, size });
    start += size;

    if (start >= viewportEnd) {
      if (overscanRemaining <= 0) break;
      overscanRemaining -= 1;
    }
  }

  return { virtualItems, totalSize, measureElement };
}
