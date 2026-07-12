import { useEffect, useRef, useState } from "react";
import Skeleton from "@mui/material/Skeleton";
import type { Product } from "@/@types/product";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { fetchProductChunk } from "@/data/chunkFetcher";
import { useVirtualizer } from "@/hooks/useVirtualizer";
import {
  ProductFeedRow,
  ProductFeedTrack,
  ProductFeedViewport,
} from "@/views/ProductFeed/ProductFeed.style";

const TOTAL_PRODUCTS = 1_000_000;
const CARD_HEIGHT = 96;
const SEED = 1;

export const ProductFeed = () => {
  const scrollElementRef = useRef<HTMLDivElement | null>(null);
  const [productsByIndex, setProductsByIndex] = useState<Map<number, Product>>(
    new Map(),
  );
  const { virtualItems, totalSize } = useVirtualizer({
    count: TOTAL_PRODUCTS,
    itemSize: CARD_HEIGHT,
    scrollElementRef,
  });

  useEffect(() => {
    if (virtualItems.length === 0) return;

    const missing = virtualItems.filter(
      (item) => !productsByIndex.has(item.index),
    );
    if (missing.length === 0) return;

    const offset = missing[0]!.index;
    const limit = missing[missing.length - 1]!.index - offset + 1;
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
  }, [virtualItems, productsByIndex]);

  return (
    <ProductFeedViewport
      ref={scrollElementRef}
      data-testid="product-feed-viewport"
    >
      <ProductFeedTrack totalSize={totalSize}>
        {virtualItems.map((item) => {
          const product = productsByIndex.get(item.index);
          return (
            <ProductFeedRow
              key={item.index}
              start={item.start}
              size={item.size}
            >
              {product ? (
                <ProductCard product={product} />
              ) : (
                <Skeleton variant="rectangular" height="100%" />
              )}
            </ProductFeedRow>
          );
        })}
      </ProductFeedTrack>
    </ProductFeedViewport>
  );
};
