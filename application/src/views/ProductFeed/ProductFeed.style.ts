import Box from "@mui/material/Box";
import { alpha, styled } from "@mui/material/styles";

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
})<{ totalSize: number }>(({ theme, totalSize }) => ({
  position: "relative",
  height: totalSize,
  width: "100%",
  margin: theme.spacing(10, 0),
}));

const FAB_CLEARANCE = 88;

export const ProductFeedRailRow = styled(Box, {
  name: "ProductFeedRailRow",
  shouldForwardProp: (prop) => prop !== "size",
})<{ size: number }>(({ theme, size }) => ({
  position: "sticky",
  top: 0,
  height: size,
  zIndex: 1,
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  backgroundColor: alpha(theme.palette.background.default, 0.72),
  backdropFilter: "blur(20px) saturate(160%)",
  WebkitBackdropFilter: "blur(20px) saturate(160%)",
  borderBottom: `1px solid ${alpha("#ffffff", 0.06)}`,
  padding: theme.spacing(1, 3),
  paddingInlineStart: FAB_CLEARANCE,
  boxSizing: "border-box",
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
    gap: theme.spacing(5),
    padding: theme.spacing(0, 5),
    boxSizing: "border-box",
  }),
);
