import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

const BAR_HEIGHT = 64;

export const SearchBar = styled(Box, { name: "SearchBar" })(({ theme }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  height: BAR_HEIGHT,
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 2),
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  zIndex: theme.zIndex.appBar,
}));

export const SearchOverlay = styled(Box, { name: "SearchOverlay" })(
  ({ theme }) => ({
    position: "fixed",
    top: BAR_HEIGHT,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.palette.background.default,
    zIndex: theme.zIndex.appBar - 1,
    display: "flex",
    flexDirection: "column",
  }),
);

export const SearchResultsViewport = styled(Box, {
  name: "SearchResultsViewport",
})({
  flex: 1,
  overflowY: "auto",
  position: "relative",
});

export const SearchResultsTrack = styled(Box, {
  name: "SearchResultsTrack",
  shouldForwardProp: (prop) => prop !== "totalSize",
})<{ totalSize: number }>(({ totalSize }) => ({
  position: "relative",
  height: totalSize,
  width: "100%",
}));

export const SearchResultRow = styled(Box, {
  name: "SearchResultRow",
  shouldForwardProp: (prop) => prop !== "start" && prop !== "size",
})<{ start: number; size: number }>(({ start, size }) => ({
  position: "absolute",
  top: start,
  left: 0,
  width: "100%",
  height: size,
  boxSizing: "border-box",
}));
