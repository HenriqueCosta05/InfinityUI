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

export const ProductFeedRow = styled(Box, {
  name: "ProductFeedRow",
  shouldForwardProp: (prop) => prop !== "start" && prop !== "size",
})<{ start: number; size: number }>(({ start, size }) => ({
  position: "absolute",
  top: start,
  left: 0,
  width: "100%",
  height: size,
}));
