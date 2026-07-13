import { useEffect, useRef, useState } from "react";
import Skeleton from "@mui/material/Skeleton";
import type { Product } from "@/@types/product";
import { CategoryRail } from "@/components/CategoryRail/CategoryRail";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { fetchProductChunk } from "@/data/chunkFetcher";
import { useGridVirtualizer } from "@/hooks/useGridVirtualizer";
import {
  ProductFeedGridRow,
  ProductFeedRailRow,
  ProductFeedTrack,
  ProductFeedViewport,
} from "@/views/ProductFeed/ProductFeed.style";

const TOTAL_PRODUCTS = 1_000_000;
const ROW_HEIGHT = 96;
const RAIL_HEIGHT = 64;
const MIN_COLUMN_WIDTH = 280;
const SEED = 1;

export const ProductFeed = () => {
  const scrollElementRef = useRef<HTMLDivElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [productsByIndex, setProductsByIndex] = useState<Map<number, Product>>(
    new Map(),
  );
  const { virtualRows, totalSize, columnCount } = useGridVirtualizer({
    count: TOTAL_PRODUCTS,
    rowHeight: ROW_HEIGHT,
    minColumnWidth: MIN_COLUMN_WIDTH,
    scrollElementRef,
  });

  useEffect(() => {
    if (virtualRows.length === 0) return;

    const indices = virtualRows.flatMap((row) => row.itemIndices);
    const missing = indices.filter((index) => !productsByIndex.has(index));
    if (missing.length === 0) return;

    const offset = missing[0]!;
    const limit = missing[missing.length - 1]! - offset + 1;
    let cancelled = false;

    fetchProductChunk({
      offset,
      limit,
      totalCount: TOTAL_PRODUCTS,
      seed: SEED,
    }).then((chunk) => {
      if (cancelled) return;
      setProductsByIndex((previous) => {
        const next = new Map(previous);
        chunk.products.forEach((product) => next.set(product.id, product));
        return next;
      });
    });

    return () => {
      cancelled = true;
    };
  }, [virtualRows, productsByIndex]);

  return (
    <ProductFeedViewport
      ref={scrollElementRef}
      data-testid="product-feed-viewport"
    >
      <ProductFeedTrack totalSize={totalSize + RAIL_HEIGHT}>
        <ProductFeedRailRow size={RAIL_HEIGHT}>
          <CategoryRail
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </ProductFeedRailRow>
        {virtualRows.map((row) => (
          <ProductFeedGridRow
            key={row.index}
            start={row.start + RAIL_HEIGHT}
            size={row.size}
            columnCount={columnCount}
          >
            {row.itemIndices.map((index) => {
              const product = productsByIndex.get(index);
              return product ? (
                <ProductCard key={index} product={product} />
              ) : (
                <Skeleton key={index} variant="rectangular" height="100%" />
              );
            })}
          </ProductFeedGridRow>
        ))}
      </ProductFeedTrack>
    </ProductFeedViewport>
  );
};
