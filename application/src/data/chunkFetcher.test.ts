import { fetchProductChunk } from "@/data/chunkFetcher";

describe("fetchProductChunk", () => {
  it("resolves the requested slice with hasMore true when more remain", async () => {
    const chunk = await fetchProductChunk({
      offset: 0,
      limit: 10,
      totalCount: 1_000_000,
      latencyMs: 0,
    });
    expect(chunk.products).toHaveLength(10);
    expect(chunk.products[0]?.id).toBe(0);
    expect(chunk.hasMore).toBe(true);
  });

  it("clamps the slice and reports hasMore false at the end of the dataset", async () => {
    const chunk = await fetchProductChunk({
      offset: 95,
      limit: 10,
      totalCount: 100,
      latencyMs: 0,
    });
    expect(chunk.products).toHaveLength(5);
    expect(chunk.hasMore).toBe(false);
  });

  it("returns an empty chunk when offset is past the dataset", async () => {
    const chunk = await fetchProductChunk({
      offset: 200,
      limit: 10,
      totalCount: 100,
      latencyMs: 0,
    });
    expect(chunk.products).toEqual([]);
    expect(chunk.hasMore).toBe(false);
  });
});
