import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

export const CategoryRailRoot = styled(Box, { name: "CategoryRailRoot" })(
  ({ theme }) => ({
    display: "flex",
    gap: theme.spacing(1),
    overflowX: "auto",
    padding: theme.spacing(1, 2),
  }),
);
