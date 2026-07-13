import { useRef } from "react";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import RemoveIcon from "@mui/icons-material/Remove";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { generateProduct } from "@/data/generator";
import {
  CartDrawerRow,
  CartDrawerTrack,
  CartDrawerViewport,
} from "@/features/cart/CartDrawer.style";
import { useVirtualizer } from "@/hooks/useVirtualizer";
import { useCartStore } from "@/store/cartStore";

const SEED = 1;
const ROW_HEIGHT = 72;

export interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const CartDrawer = ({ open, onClose }: CartDrawerProps) => {
  const { t } = useTranslation();
  const scrollElementRef = useRef<HTMLDivElement | null>(null);
  const quantities = useCartStore((state) => state.quantities);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const entries = Array.from(quantities.entries());
  const totalItems = entries.reduce((sum, [, quantity]) => sum + quantity, 0);

  const { virtualItems, totalSize } = useVirtualizer({
    count: entries.length,
    itemSize: ROW_HEIGHT,
    scrollElementRef,
  });

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      data-testid="cart-drawer"
    >
      <Stack sx={{ width: 360, height: "100%" }}>
        <Typography
          variant="h6"
          sx={{
            p: 3,
            borderBottom: (theme) =>
              `1px solid ${theme.palette.mode === "dark" ? "rgba(255,255,255,0.08)" : theme.palette.divider}`,
          }}
        >
          {t("cart.title", { count: totalItems })}
        </Typography>
        <CartDrawerViewport
          ref={scrollElementRef}
          data-testid="cart-drawer-viewport"
        >
          <CartDrawerTrack totalSize={totalSize}>
            {virtualItems.map((item) => {
              const entry = entries[item.index];
              if (!entry) return null;
              const [productId, quantity] = entry;
              const product = generateProduct(SEED, productId);
              return (
                <CartDrawerRow
                  key={productId}
                  start={item.start}
                  size={item.size}
                >
                  <Typography variant="body2" sx={{ flex: 1 }} noWrap>
                    {product.name}
                  </Typography>
                  <IconButton
                    size="small"
                    aria-label={t("cart.decrease")}
                    onClick={() => setQuantity(productId, quantity - 1)}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography variant="body2">{quantity}</Typography>
                  <IconButton
                    size="small"
                    aria-label={t("cart.increase")}
                    onClick={() => setQuantity(productId, quantity + 1)}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="small"
                    aria-label={t("cart.remove")}
                    onClick={() => removeItem(productId)}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </CartDrawerRow>
              );
            })}
          </CartDrawerTrack>
        </CartDrawerViewport>
      </Stack>
    </Drawer>
  );
};
