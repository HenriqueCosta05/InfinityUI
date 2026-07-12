import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

export const ProductCardRoot = styled(Box, { name: "ProductCardRoot" })(
  ({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: theme.spacing(0.5),
    height: "100%",
    padding: theme.spacing(2),
    borderBottom: `1px solid ${theme.palette.divider}`,
    boxSizing: "border-box",
  }),
);
