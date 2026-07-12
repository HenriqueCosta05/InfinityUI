import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Badge from "@mui/material/Badge";
import Fab from "@mui/material/Fab";
import { useTranslation } from "react-i18next";
import { useCartStore } from "@/store/cartStore";

export interface CartButtonProps {
  onClick: () => void;
}

export const CartButton = ({ onClick }: CartButtonProps) => {
  const { t } = useTranslation();
  const lineCount = useCartStore((state) => state.quantities.size);

  return (
    <Fab
      aria-label={t("cart.open", { count: lineCount })}
      onClick={onClick}
      data-testid="cart-button"
      sx={{
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Badge badgeContent={lineCount} color="primary">
        <ShoppingCartIcon />
      </Badge>
    </Fab>
  );
};
