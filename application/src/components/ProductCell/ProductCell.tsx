import { use } from "react";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { getProductChunkPromise } from "@/data/productChunkCache";

export interface ProductCellProps {
  index: number;
}

export const ProductCell = ({ index }: ProductCellProps) => {
  const chunk = use(getProductChunkPromise(index));
  const product = chunk.get(index)!;
  return <ProductCard product={product} />;
};
