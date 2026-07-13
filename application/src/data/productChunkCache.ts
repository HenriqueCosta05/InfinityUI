import type { Product } from "@/@types/product";
import { fetchProductChunk } from "@/data/chunkFetcher";

export const TOTAL_PRODUCTS = 1_000_000;
export const CHUNK_SIZE = 40;
const SEED = 1;

const chunkPromises = new Map<number, Promise<Map<number, Product>>>();

function loadChunk(chunkKey: number): Promise<Map<number, Product>> {
  const offset = chunkKey * CHUNK_SIZE;
  const limit = Math.min(CHUNK_SIZE, TOTAL_PRODUCTS - offset);

  return fetchProductChunk({
    offset,
    limit,
    totalCount: TOTAL_PRODUCTS,
    seed: SEED,
  }).then((result) => {
    const byIndex = new Map<number, Product>();
    result.products.forEach((product) => byIndex.set(product.id, product));
    return byIndex;
  });
}

/**
 * Every index in the same chunk shares one in-flight promise, so a Suspense
 * boundary reading `use()` on it resolves together with its chunk-mates
 * instead of firing a fetch per row.
 */
export function getProductChunkPromise(
  index: number,
): Promise<Map<number, Product>> {
  const chunkKey = Math.floor(index / CHUNK_SIZE);
  let promise = chunkPromises.get(chunkKey);
  if (!promise) {
    promise = loadChunk(chunkKey);
    chunkPromises.set(chunkKey, promise);
  }
  return promise;
}
