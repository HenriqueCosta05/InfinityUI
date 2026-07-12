import { useEffect, useRef, useState } from "react";

export interface VirtualItem {
  index: number;
  start: number;
  size: number;
}

export interface UseVirtualizerOptions {
  count: number;
  itemSize: number;
  overscan?: number;
  scrollElementRef: React.RefObject<HTMLElement | null>;
}

export interface UseVirtualizerResult {
  virtualItems: VirtualItem[];
  totalSize: number;
}

export function useVirtualizer(
  options: UseVirtualizerOptions,
): UseVirtualizerResult {
  const { count, itemSize, scrollElementRef } = options;
  const overscan = options.overscan ?? 3;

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

  const totalSize = count * itemSize;

  if (count === 0 || itemSize <= 0) {
    return { virtualItems: [], totalSize };
  }

  const startIndex = Math.max(
    0,
    Math.floor(scrollOffset / itemSize) - overscan,
  );
  const visibleCount = Math.ceil(viewportSize / itemSize) + overscan * 2;
  const endIndex = Math.min(count - 1, startIndex + visibleCount);

  const virtualItems: VirtualItem[] = [];
  for (let index = startIndex; index <= endIndex; index += 1) {
    virtualItems.push({ index, start: index * itemSize, size: itemSize });
  }

  return { virtualItems, totalSize };
}
