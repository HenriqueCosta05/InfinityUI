import type { Product } from "@/@types/product";
import { generateProducts } from "@/data/generator";

export interface FetchProductChunkOptions {
  offset: number;
  limit: number;
  totalCount: number;
  seed?: number;
  latencyMs?: number;
}

export interface ProductChunk {
  products: Product[];
  hasMore: boolean;
}

export function fetchProductChunk({
  offset,
  limit,
  totalCount,
  seed = 1,
  latencyMs = 150,
}: FetchProductChunkOptions): Promise<ProductChunk> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const remaining = Math.max(0, totalCount - offset);
      const count = Math.min(limit, remaining);
      const products = generateProducts(count, offset, seed);
      resolve({ products, hasMore: offset + count < totalCount });
    }, latencyMs);
  });
}
