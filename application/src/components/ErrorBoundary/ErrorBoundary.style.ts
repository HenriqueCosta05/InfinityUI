import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

export const ErrorBoundaryRoot = styled(Box, { name: "ErrorBoundaryRoot" })(
  ({ theme }) => ({
    padding: theme.spacing(2),
  }),
);
