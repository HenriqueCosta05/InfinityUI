import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

export const SettingsPanelViewport = styled(Box, {
  name: "SettingsPanelViewport",
})({
  flex: 1,
  overflowY: "auto",
  position: "relative",
});

export const SettingsPanelTrack = styled(Box, {
  name: "SettingsPanelTrack",
  shouldForwardProp: (prop) => prop !== "totalSize",
})<{ totalSize: number }>(({ totalSize }) => ({
  position: "relative",
  height: totalSize,
  width: "100%",
}));

export const SettingsHeaderRow = styled(Box, {
  name: "SettingsHeaderRow",
  shouldForwardProp: (prop) => prop !== "start" && prop !== "size",
})<{ start: number; size: number }>(({ theme, start, size }) => ({
  position: "absolute",
  top: start,
  left: 0,
  width: "100%",
  height: size,
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 2),
  boxSizing: "border-box",
  backgroundColor: theme.palette.action.hover,
}));

export const SettingsItemRow = styled(Box, {
  name: "SettingsItemRow",
  shouldForwardProp: (prop) => prop !== "start" && prop !== "size",
})<{ start: number; size: number }>(({ theme, start, size }) => ({
  position: "absolute",
  top: start,
  left: 0,
  width: "100%",
  height: size,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(0, 2),
  boxSizing: "border-box",
  borderBottom: `1px solid ${theme.palette.divider}`,
}));
