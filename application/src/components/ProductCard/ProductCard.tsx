import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import type { Product } from "@/@types/product";
import { ProductCardRoot } from "@/components/ProductCard/ProductCard.style";
import { useCartStore } from "@/store/cartStore";

export interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { t } = useTranslation();
  const addItem = useCartStore((state) => state.addItem);

  return (
    <ProductCardRoot>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
      >
        <Typography variant="subtitle1">{product.name}</Typography>
        <IconButton
          size="small"
          aria-label={t("cart.add")}
          onClick={() => addItem(product.id)}
        >
          <AddShoppingCartIcon fontSize="small" />
        </IconButton>
      </Stack>
      <Typography variant="body2" color="text.secondary">
        {product.category} · {t("product.rating", { rating: product.rating })}
      </Typography>
      <Typography variant="body2">
        {t("product.price", { price: product.price.toFixed(2) })}
      </Typography>
    </ProductCardRoot>
  );
};
