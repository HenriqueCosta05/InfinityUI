import { useEffect, useRef, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import type { Product } from "@/@types/product";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { fetchSearchChunk } from "@/data/searchFetcher";
import {
  SearchBar,
  SearchOverlay,
  SearchResultRow,
  SearchResultsTrack,
  SearchResultsViewport,
} from "@/features/search/Search.style";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useVirtualizer } from "@/hooks/useVirtualizer";

const TOTAL_PRODUCTS = 1_000_000;
const SCAN_CHUNK_SIZE = 2_000;
const MAX_MATCHES = 500;
const MAX_SCANNED = 20_000;
const ROW_HEIGHT = 96;
const DEBOUNCE_MS = 300;
const SEED = 1;

export const Search = () => {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, DEBOUNCE_MS);
  const [results, setResults] = useState<Product[]>([]);
  const scrollElementRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (debouncedQuery.trim().length === 0) {
      return;
    }

    let cancelled = false;

    const scan = async (offset: number, collected: Product[]) => {
      if (offset === 0) setResults([]);

      const chunk = await fetchSearchChunk({
        query: debouncedQuery,
        offset,
        scanSize: SCAN_CHUNK_SIZE,
        totalCount: TOTAL_PRODUCTS,
        seed: SEED,
      });
      if (cancelled) return;

      const next = collected.concat(chunk.matches);
      setResults(next);

      if (
        chunk.hasMore &&
        next.length < MAX_MATCHES &&
        chunk.nextOffset < MAX_SCANNED
      ) {
        await scan(chunk.nextOffset, next);
      }
    };

    void scan(0, []);

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  const { virtualItems, totalSize } = useVirtualizer({
    count: results.length,
    itemSize: ROW_HEIGHT,
    scrollElementRef,
  });

  const isActive = debouncedQuery.trim().length > 0;

  return (
    <>
      <SearchBar>
        <TextField
          fullWidth
          size="small"
          variant="standard"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("search.placeholder")}
          slotProps={{
            input: {
              disableUnderline: true,
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />
      </SearchBar>
      {isActive && (
        <SearchOverlay data-testid="search-overlay">
          {results.length === 0 ? (
            <Typography variant="body2" sx={{ p: 2 }} color="text.secondary">
              {t("search.noResults")}
            </Typography>
          ) : (
            <SearchResultsViewport
              ref={scrollElementRef}
              data-testid="search-results-viewport"
            >
              <SearchResultsTrack totalSize={totalSize}>
                {virtualItems.map((item) => {
                  const product = results[item.index];
                  if (!product) return null;
                  return (
                    <SearchResultRow
                      key={product.id}
                      start={item.start}
                      size={item.size}
                    >
                      <ProductCard product={product} />
                    </SearchResultRow>
                  );
                })}
              </SearchResultsTrack>
            </SearchResultsViewport>
          )}
        </SearchOverlay>
      )}
    </>
  );
};
