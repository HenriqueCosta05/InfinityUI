import Box from "@mui/material/Box";
import { alpha, styled } from "@mui/material/styles";

const BAR_MARGIN = 16;
export const SEARCH_CONTENT_OFFSET = 72;

export const SearchBar = styled(Box, { name: "SearchBar" })(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  minWidth: 200,
  flex: "0 1 320",
  height: 40,
  padding: theme.spacing(0, 1.5),
  borderRadius: 999,
  backgroundColor: alpha(theme.palette.background.paper, 0.5),
  backdropFilter: "blur(16px) saturate(160%)",
  WebkitBackdropFilter: "blur(16px) saturate(160%)",
  border: `1px solid ${alpha("#ffffff", 0.08)}`,
  boxShadow: `0 2px 8px ${alpha("#000000", 0.15)}`,
  transition: theme.transitions.create(["border-color", "box-shadow"], {
    duration: 200,
  }),
  "&:focus-within": {
    borderColor: alpha(theme.palette.primary.main, 0.4),
    boxShadow: `0 2px 12px ${alpha("#000000", 0.2)}, 0 0 0 2px ${alpha(theme.palette.primary.main, 0.1)}`,
  },
  "& .MuiOutlinedInput-notchedOutline": {
    border: "none",
  },
  "& .MuiInputBase-root": {
    backgroundColor: "transparent",
  },
}));

export const SearchOverlay = styled(Box, { name: "SearchOverlay" })(
  ({ theme }) => ({
    position: "fixed",
    top: SEARCH_CONTENT_OFFSET,
    left: BAR_MARGIN,
    right: BAR_MARGIN,
    bottom: BAR_MARGIN,
    maxWidth: 640,
    marginInline: "auto",
    borderRadius: theme.shape.borderRadius * 2,
    backgroundColor: alpha(theme.palette.background.paper, 0.8),
    backdropFilter: "blur(24px) saturate(180%)",
    WebkitBackdropFilter: "blur(24px) saturate(180%)",
    border: `1px solid ${alpha("#ffffff", 0.1)}`,
    boxShadow: `0 16px 48px ${alpha("#000000", 0.45)}`,
    overflow: "hidden",
    zIndex: theme.zIndex.modal - 1,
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
})<{ start: number; size: number }>(({ theme, start, size }) => ({
  position: "absolute",
  top: start,
  left: 0,
  width: "100%",
  height: size,
  padding: theme.spacing(1, 2),
  boxSizing: "border-box",
}));
