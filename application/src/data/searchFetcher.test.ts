import { generateProduct } from "@/data/generator";
import { fetchSearchChunk } from "@/data/searchFetcher";

describe("fetchSearchChunk", () => {
  it("returns products whose name matches the query within the scanned window", async () => {
    const target = generateProduct(1, 0);
    const chunk = await fetchSearchChunk({
      query: target.name,
      offset: 0,
      scanSize: 50,
      totalCount: 1_000_000,
      latencyMs: 0,
    });
    expect(chunk.matches.map((product) => product.id)).toContain(target.id);
  });

  it("matches by category, case-insensitively", async () => {
    const target = generateProduct(1, 0);
    const chunk = await fetchSearchChunk({
      query: target.category.toUpperCase(),
      offset: 0,
      scanSize: 50,
      totalCount: 1_000_000,
      latencyMs: 0,
    });
    expect(
      chunk.matches.every((product) => product.category === target.category),
    ).toBe(true);
  });

  it("reports hasMore true when the scan window doesn't reach totalCount", async () => {
    const chunk = await fetchSearchChunk({
      query: "",
      offset: 0,
      scanSize: 10,
      totalCount: 100,
      latencyMs: 0,
    });
    expect(chunk.nextOffset).toBe(10);
    expect(chunk.hasMore).toBe(true);
  });

  it("clamps the scan window and reports hasMore false at the end of the dataset", async () => {
    const chunk = await fetchSearchChunk({
      query: "",
      offset: 95,
      scanSize: 10,
      totalCount: 100,
      latencyMs: 0,
    });
    expect(chunk.nextOffset).toBe(100);
    expect(chunk.hasMore).toBe(false);
  });

  it("is deterministic for the same seed and offset", async () => {
    const first = await fetchSearchChunk({
      query: "",
      offset: 0,
      scanSize: 20,
      totalCount: 1000,
      seed: 5,
      latencyMs: 0,
    });
    const second = await fetchSearchChunk({
      query: "",
      offset: 0,
      scanSize: 20,
      totalCount: 1000,
      seed: 5,
      latencyMs: 0,
    });
    expect(first).toEqual(second);
  });
});
