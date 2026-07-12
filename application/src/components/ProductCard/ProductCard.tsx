import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import type { Product } from "@/@types/product";
import { ProductCardRoot } from "@/components/ProductCard/ProductCard.style";

export interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { t } = useTranslation();

  return (
    <ProductCardRoot>
      <Typography variant="subtitle1">{product.name}</Typography>
      <Typography variant="body2" color="text.secondary">
        {product.category} · {t("product.rating", { rating: product.rating })}
      </Typography>
      <Typography variant="body2">
        {t("product.price", { price: product.price.toFixed(2) })}
      </Typography>
    </ProductCardRoot>
  );
};
