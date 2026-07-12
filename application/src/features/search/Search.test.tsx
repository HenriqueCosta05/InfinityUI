import { act, fireEvent, screen } from "@testing-library/react";
import { generateProduct } from "@/data/generator";
import * as searchFetcherModule from "@/data/searchFetcher";
import { Search } from "@/features/search/Search";
import { renderWithProviders } from "@/test/renderWithProviders";

afterEach(() => {
  vi.restoreAllMocks();
});

it("shows matching results after the debounce delay", async () => {
  const target = generateProduct(1, 0);
  renderWithProviders(<Search />);

  const input = screen.getByPlaceholderText("Search products...");
  fireEvent.change(input, { target: { value: target.name } });

  expect(await screen.findByText(target.name)).toBeInTheDocument();
});

it("debounces: only the final query triggers a fetch", async () => {
  vi.useFakeTimers();
  const spy = vi
    .spyOn(searchFetcherModule, "fetchSearchChunk")
    .mockResolvedValue({ matches: [], nextOffset: 2000, hasMore: false });

  renderWithProviders(<Search />);
  const input = screen.getByPlaceholderText("Search products...");

  fireEvent.change(input, { target: { value: "w" } });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(100);
  });
  fireEvent.change(input, { target: { value: "wi" } });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(100);
  });
  fireEvent.change(input, { target: { value: "wid" } });

  await act(async () => {
    await vi.advanceTimersByTimeAsync(300);
  });

  expect(spy).toHaveBeenCalledTimes(1);
  expect(spy).toHaveBeenCalledWith(expect.objectContaining({ query: "wid" }));

  vi.useRealTimers();
});

it("cancels a stale in-flight scan when the query changes before it resolves", async () => {
  vi.useFakeTimers();

  let resolveStale!: (value: searchFetcherModule.SearchChunkResult) => void;
  const stalePromise = new Promise<searchFetcherModule.SearchChunkResult>(
    (resolve) => {
      resolveStale = resolve;
    },
  );
  const staleProduct = generateProduct(1, 1);
  const freshProduct = generateProduct(1, 0);

  const spy = vi
    .spyOn(searchFetcherModule, "fetchSearchChunk")
    .mockImplementationOnce(() => stalePromise)
    .mockResolvedValueOnce({
      matches: [freshProduct],
      nextOffset: 2000,
      hasMore: false,
    });

  renderWithProviders(<Search />);
  const input = screen.getByPlaceholderText("Search products...");

  fireEvent.change(input, { target: { value: "stale" } });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(300);
  });

  fireEvent.change(input, { target: { value: "fresh" } });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(300);
  });

  await act(async () => {
    resolveStale({
      matches: [staleProduct],
      nextOffset: 2000,
      hasMore: false,
    });
    await Promise.resolve();
  });

  expect(spy).toHaveBeenCalledTimes(2);
  expect(screen.getByText(freshProduct.name)).toBeInTheDocument();
  expect(screen.queryByText(staleProduct.name)).not.toBeInTheDocument();

  vi.useRealTimers();
});
