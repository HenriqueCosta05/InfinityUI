import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

export const PerfHudPanel = styled(Box, { name: "PerfHudPanel" })(
  ({ theme }) => ({
    position: "fixed",
    bottom: 72,
    left: 16,
    zIndex: theme.zIndex.tooltip,
    padding: theme.spacing(1.5),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[8],
    fontFamily: "monospace",
    fontSize: theme.typography.pxToRem(13),
    minWidth: 160,
  }),
);

export const PerfHudRow = styled(Box, { name: "PerfHudRow" })({
  whiteSpace: "nowrap",
});
