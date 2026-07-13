import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

const FAB_CLEARANCE = 88;

export const CategoryRailRoot = styled(Box, { name: "CategoryRailRoot" })(
  ({ theme }) => ({
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(2),
    flex: 1,
    height: "100%",
    overflowX: "auto",
    padding: theme.spacing(0, 3),
    paddingInlineEnd: FAB_CLEARANCE,
    scrollbarWidth: "none",
    "&::-webkit-scrollbar": { display: "none" },
    maskImage:
      "linear-gradient(to right, transparent, black 24px, black calc(100% - 24px), transparent)",
    WebkitMaskImage:
      "linear-gradient(to right, transparent, black 24px, black calc(100% - 24px), transparent)",
  }),
);
