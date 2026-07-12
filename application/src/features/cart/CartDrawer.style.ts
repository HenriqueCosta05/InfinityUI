import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

export const CartDrawerViewport = styled(Box, { name: "CartDrawerViewport" })({
  flex: 1,
  overflowY: "auto",
  position: "relative",
});

export const CartDrawerTrack = styled(Box, {
  name: "CartDrawerTrack",
  shouldForwardProp: (prop) => prop !== "totalSize",
})<{ totalSize: number }>(({ totalSize }) => ({
  position: "relative",
  height: totalSize,
  width: "100%",
}));

export const CartDrawerRow = styled(Box, {
  name: "CartDrawerRow",
  shouldForwardProp: (prop) => prop !== "start" && prop !== "size",
})<{ start: number; size: number }>(({ theme, start, size }) => ({
  position: "absolute",
  top: start,
  left: 0,
  width: "100%",
  height: size,
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(0, 2),
  boxSizing: "border-box",
  borderBottom: `1px solid ${theme.palette.divider}`,
}));
