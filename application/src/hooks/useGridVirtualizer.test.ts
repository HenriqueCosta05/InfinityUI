import { renderHook } from "@testing-library/react";
import { useGridVirtualizer } from "./useGridVirtualizer";

function makeScrollElementRef(clientWidth: number, clientHeight = 500) {
  const el = document.createElement("div");
  Object.defineProperty(el, "clientWidth", {
    value: clientWidth,
    configurable: true,
  });
  Object.defineProperty(el, "clientHeight", {
    value: clientHeight,
    configurable: true,
  });
  Object.defineProperty(el, "scrollTop", {
    value: 0,
    configurable: true,
  });
  return { current: el };
}

describe("useGridVirtualizer", () => {
  it("derives column count from viewport width and min column width", () => {
    const scrollElementRef = makeScrollElementRef(1000);
    const { result } = renderHook(() =>
      useGridVirtualizer({
        count: 100,
        rowHeight: 100,
        minColumnWidth: 300,
        scrollElementRef,
      }),
    );
    expect(result.current.columnCount).toBe(3);
  });

  it("falls back to a single column when viewport is narrower than min column width", () => {
    const scrollElementRef = makeScrollElementRef(200);
    const { result } = renderHook(() =>
      useGridVirtualizer({
        count: 10,
        rowHeight: 100,
        minColumnWidth: 300,
        scrollElementRef,
      }),
    );
    expect(result.current.columnCount).toBe(1);
  });

  it("groups item indices into rows of columnCount size", () => {
    const scrollElementRef = makeScrollElementRef(900);
    const { result } = renderHook(() =>
      useGridVirtualizer({
        count: 7,
        rowHeight: 100,
        minColumnWidth: 300,
        overscan: 0,
        scrollElementRef,
      }),
    );
    expect(result.current.columnCount).toBe(3);
    expect(result.current.virtualRows.map((row) => row.itemIndices)).toEqual([
      [0, 1, 2],
      [3, 4, 5],
      [6],
    ]);
  });

  it("computes total size from row count and row height", () => {
    const scrollElementRef = makeScrollElementRef(900);
    const { result } = renderHook(() =>
      useGridVirtualizer({
        count: 7,
        rowHeight: 100,
        minColumnWidth: 300,
        scrollElementRef,
      }),
    );
    expect(result.current.totalSize).toBe(300);
  });

  it("keeps the mounted row count bounded regardless of dataset size", () => {
    const scrollElementRef = makeScrollElementRef(900);
    const { result } = renderHook(() =>
      useGridVirtualizer({
        count: 1_000_000,
        rowHeight: 100,
        minColumnWidth: 300,
        overscan: 2,
        scrollElementRef,
      }),
    );
    expect(result.current.virtualRows.length).toBeLessThan(20);
  });
});
