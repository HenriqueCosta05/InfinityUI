import { renderHook } from "@testing-library/react";
import { useVirtualizer } from "./useVirtualizer";

function makeScrollElementRef(clientHeight: number, scrollTop = 0) {
  const el = document.createElement("div");
  Object.defineProperty(el, "clientHeight", {
    value: clientHeight,
    configurable: true,
  });
  Object.defineProperty(el, "scrollTop", {
    value: scrollTop,
    configurable: true,
  });
  return { current: el };
}

describe("useVirtualizer", () => {
  it("returns no virtual items for an empty list", () => {
    const scrollElementRef = makeScrollElementRef(500);
    const { result } = renderHook(() =>
      useVirtualizer({ count: 0, itemSize: 50, scrollElementRef }),
    );
    expect(result.current.virtualItems).toEqual([]);
    expect(result.current.totalSize).toBe(0);
  });

  it("computes total size from count and itemSize", () => {
    const scrollElementRef = makeScrollElementRef(500);
    const { result } = renderHook(() =>
      useVirtualizer({ count: 1_000_000, itemSize: 50, scrollElementRef }),
    );
    expect(result.current.totalSize).toBe(50_000_000);
  });

  it("only mounts a bounded window of items regardless of dataset size", () => {
    const scrollElementRef = makeScrollElementRef(500);
    const { result } = renderHook(() =>
      useVirtualizer({
        count: 1_000_000,
        itemSize: 50,
        overscan: 2,
        scrollElementRef,
      }),
    );
    expect(result.current.virtualItems.length).toBeLessThan(20);
    expect(result.current.virtualItems[0]?.index).toBe(0);
  });

  it("keeps the visible window size constant as dataset scale grows from 1k to 1M", () => {
    const windowSizes = [1_000, 10_000, 100_000, 1_000_000].map((count) => {
      const scrollElementRef = makeScrollElementRef(500);
      const { result } = renderHook(() =>
        useVirtualizer({ count, itemSize: 50, overscan: 2, scrollElementRef }),
      );
      return result.current.virtualItems.length;
    });
    expect(new Set(windowSizes).size).toBe(1);
  });

  it("windows around the current scroll offset", () => {
    const scrollElementRef = makeScrollElementRef(500, 5000);
    const { result } = renderHook(() =>
      useVirtualizer({
        count: 1_000_000,
        itemSize: 50,
        overscan: 2,
        scrollElementRef,
      }),
    );
    const indices = result.current.virtualItems.map((item) => item.index);
    expect(indices[0]).toBe(98);
  });

  describe("variable-height items", () => {
    it("computes offsets from a per-index size function", () => {
      const scrollElementRef = makeScrollElementRef(500);
      const { result } = renderHook(() =>
        useVirtualizer({
          count: 20,
          itemSize: (index) => (index < 5 ? 100 : 50),
          overscan: 0,
          scrollElementRef,
        }),
      );

      expect(result.current.totalSize).toBe(5 * 100 + 15 * 50);
      expect(
        result.current.virtualItems.map((item) => [item.index, item.start]),
      ).toEqual([
        [0, 0],
        [1, 100],
        [2, 200],
        [3, 300],
        [4, 400],
      ]);
    });

    it("updates total size after a real measurement replaces the estimate", () => {
      class ControllableResizeObserver {
        static last: ControllableResizeObserver | null = null;
        callback: ResizeObserverCallback;
        constructor(callback: ResizeObserverCallback) {
          this.callback = callback;
          ControllableResizeObserver.last = this;
        }
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
      }
      const originalResizeObserver = globalThis.ResizeObserver;
      globalThis.ResizeObserver =
        ControllableResizeObserver as unknown as typeof ResizeObserver;

      try {
        const scrollElementRef = makeScrollElementRef(500);
        const { result, rerender } = renderHook(() =>
          useVirtualizer({
            count: 10,
            itemSize: () => 50,
            overscan: 1,
            scrollElementRef,
          }),
        );
        expect(result.current.totalSize).toBe(500);

        const fakeEl = document.createElement("div");
        Object.defineProperty(fakeEl, "getBoundingClientRect", {
          value: () => ({ height: 120 }),
        });
        result.current.measureElement(0, fakeEl);

        ControllableResizeObserver.last!.callback(
          [
            {
              target: fakeEl,
              borderBoxSize: undefined,
            } as unknown as ResizeObserverEntry,
          ],
          ControllableResizeObserver.last as unknown as ResizeObserver,
        );
        rerender();

        expect(result.current.totalSize).toBe(500 + 70);
      } finally {
        globalThis.ResizeObserver = originalResizeObserver;
      }
    });
  });
});
