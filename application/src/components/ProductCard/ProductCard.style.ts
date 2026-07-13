import Box from "@mui/material/Box";
import { alpha, styled } from "@mui/material/styles";

export const ProductCardRoot = styled(Box, { name: "ProductCardRoot" })(
  ({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: theme.spacing(1),
    height: "100%",
    padding: theme.spacing(2.5),
    boxSizing: "border-box",
    borderRadius: theme.shape.borderRadius * 1.5,
    backgroundColor: alpha(theme.palette.background.paper, 0.45),
    backgroundImage: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.55)} 0%, ${alpha(theme.palette.background.paper, 0.35)} 100%)`,
    backdropFilter: "blur(24px) saturate(180%)",
    WebkitBackdropFilter: "blur(24px) saturate(180%)",
    border: `1px solid ${alpha("#ffffff", 0.08)}`,
    boxShadow: `0 2px 12px ${alpha("#000000", 0.2)}, inset 0 1px 0 ${alpha("#ffffff", 0.05)}`,
    transition: theme.transitions.create(
      ["transform", "box-shadow", "border-color"],
      {
        duration: 250,
        easing: theme.transitions.easing.easeOut,
      },
    ),
    "&:hover": {
      transform: "translateY(-2px)",
      borderColor: alpha(theme.palette.primary.main, 0.3),
      boxShadow: `0 8px 32px ${alpha("#000000", 0.3)}, 0 0 16px ${alpha(theme.palette.primary.main, 0.15)}, inset 0 1px 0 ${alpha("#ffffff", 0.08)}`,
    },
    "@media (prefers-reduced-motion: reduce)": {
      transition: "none",
      "&:hover": { transform: "none" },
    },
  }),
);
