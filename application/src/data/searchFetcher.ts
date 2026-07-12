import type { Product } from "@/@types/product";
import { generateProduct } from "@/data/generator";

export interface SearchChunkOptions {
  query: string;
  offset: number;
  scanSize: number;
  totalCount: number;
  seed?: number;
  latencyMs?: number;
}

export interface SearchChunkResult {
  matches: Product[];
  nextOffset: number;
  hasMore: boolean;
}

export function fetchSearchChunk({
  query,
  offset,
  scanSize,
  totalCount,
  seed = 1,
  latencyMs = 100,
}: SearchChunkOptions): Promise<SearchChunkResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const remaining = Math.max(0, totalCount - offset);
      const scanCount = Math.min(scanSize, remaining);
      const normalizedQuery = query.trim().toLowerCase();

      const matches: Product[] = [];
      for (let index = offset; index < offset + scanCount; index += 1) {
        const product = generateProduct(seed, index);
        if (
          product.name.toLowerCase().includes(normalizedQuery) ||
          product.category.toLowerCase().includes(normalizedQuery)
        ) {
          matches.push(product);
        }
      }

      const nextOffset = offset + scanCount;
      resolve({ matches, nextOffset, hasMore: nextOffset < totalCount });
    }, latencyMs);
  });
}
