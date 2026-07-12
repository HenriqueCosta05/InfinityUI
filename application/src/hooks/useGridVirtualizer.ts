import { useEffect, useState } from "react";
import { useVirtualizer } from "@/hooks/useVirtualizer";

export interface VirtualRow {
  index: number;
  start: number;
  size: number;
  itemIndices: number[];
}

export interface UseGridVirtualizerOptions {
  count: number;
  rowHeight: number;
  minColumnWidth: number;
  overscan?: number;
  scrollElementRef: React.RefObject<HTMLElement | null>;
}

export interface UseGridVirtualizerResult {
  virtualRows: VirtualRow[];
  totalSize: number;
  columnCount: number;
}

export function useGridVirtualizer(
  options: UseGridVirtualizerOptions,
): UseGridVirtualizerResult {
  const { count, rowHeight, minColumnWidth, overscan, scrollElementRef } =
    options;

  const [viewportWidth, setViewportWidth] = useState(0);

  useEffect(() => {
    const el = scrollElementRef.current;
    if (!el) return;

    setViewportWidth(el.clientWidth);

    const resizeObserver = new ResizeObserver(() => {
      setViewportWidth(el.clientWidth);
    });
    resizeObserver.observe(el);

    return () => resizeObserver.disconnect();
  }, [scrollElementRef]);

  const columnCount = Math.max(1, Math.floor(viewportWidth / minColumnWidth));
  const rowCount = Math.ceil(count / columnCount);

  const { virtualItems, totalSize } = useVirtualizer({
    count: rowCount,
    itemSize: rowHeight,
    ...(overscan !== undefined ? { overscan } : {}),
    scrollElementRef,
  });

  const virtualRows: VirtualRow[] = virtualItems.map((row) => {
    const rowStart = row.index * columnCount;
    const rowEnd = Math.min(count, rowStart + columnCount);
    const itemIndices: number[] = [];
    for (let index = rowStart; index < rowEnd; index += 1) {
      itemIndices.push(index);
    }
    return { index: row.index, start: row.start, size: row.size, itemIndices };
  });

  return { virtualRows, totalSize, columnCount };
}
