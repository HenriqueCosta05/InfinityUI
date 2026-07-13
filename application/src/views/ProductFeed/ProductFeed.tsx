import { Suspense, useRef, useState } from "react";
import Skeleton from "@mui/material/Skeleton";
import { CategoryRail } from "@/components/CategoryRail/CategoryRail";
import { ProductCell } from "@/components/ProductCell/ProductCell";
import { TOTAL_PRODUCTS } from "@/data/productChunkCache";
import { Search } from "@/features/search/Search";
import { useGridVirtualizer } from "@/hooks/useGridVirtualizer";
import {
  ProductFeedGridRow,
  ProductFeedRailRow,
  ProductFeedTrack,
  ProductFeedViewport,
} from "@/views/ProductFeed/ProductFeed.style";

const ROW_HEIGHT = 96;
const RAIL_HEIGHT = 64;
const MIN_COLUMN_WIDTH = 280;

export const ProductFeed = () => {
  const scrollElementRef = useRef<HTMLDivElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { virtualRows, totalSize, columnCount } = useGridVirtualizer({
    count: TOTAL_PRODUCTS,
    rowHeight: ROW_HEIGHT,
    minColumnWidth: MIN_COLUMN_WIDTH,
    scrollElementRef,
  });

  return (
    <ProductFeedViewport
      ref={scrollElementRef}
      data-testid="product-feed-viewport"
    >
      <ProductFeedTrack totalSize={totalSize + RAIL_HEIGHT}>
        <ProductFeedRailRow size={RAIL_HEIGHT}>
          <Search />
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
            {row.itemIndices.map((index) => (
              <Suspense
                key={index}
                fallback={
                  <Skeleton
                    variant="rectangular"
                    height="100%"
                    sx={{
                      borderRadius: (theme) => `${theme.shape.borderRadius}px`,
                    }}
                  />
                }
              >
                <ProductCell index={index} />
              </Suspense>
            ))}
          </ProductFeedGridRow>
        ))}
      </ProductFeedTrack>
    </ProductFeedViewport>
  );
};
