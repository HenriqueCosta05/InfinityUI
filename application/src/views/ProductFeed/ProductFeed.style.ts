import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

export const ProductFeedViewport = styled(Box, { name: "ProductFeedViewport" })(
  {
    height: "100vh",
    overflowY: "auto",
    position: "relative",
  },
);

export const ProductFeedTrack = styled(Box, {
  name: "ProductFeedTrack",
  shouldForwardProp: (prop) => prop !== "totalSize",
})<{ totalSize: number }>(({ totalSize }) => ({
  position: "relative",
  height: totalSize,
  width: "100%",
}));

export const ProductFeedRailRow = styled(Box, {
  name: "ProductFeedRailRow",
  shouldForwardProp: (prop) => prop !== "size",
})<{ size: number }>(({ theme, size }) => ({
  position: "sticky",
  top: 0,
  height: size,
  zIndex: 1,
  backgroundColor: theme.palette.background.default,
}));

export const ProductFeedGridRow = styled(Box, {
  name: "ProductFeedGridRow",
  shouldForwardProp: (prop) =>
    prop !== "start" && prop !== "size" && prop !== "columnCount",
})<{ start: number; size: number; columnCount: number }>(
  ({ theme, start, size, columnCount }) => ({
    position: "absolute",
    top: start,
    left: 0,
    width: "100%",
    height: size,
    display: "grid",
    gridTemplateColumns: `repeat(${columnCount}, 1fr)`,
    gap: theme.spacing(1),
    boxSizing: "border-box",
  }),
);
