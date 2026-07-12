import SettingsIcon from "@mui/icons-material/Settings";
import Fab from "@mui/material/Fab";
import { useTranslation } from "react-i18next";

export interface SettingsButtonProps {
  onClick: () => void;
}

export const SettingsButton = ({ onClick }: SettingsButtonProps) => {
  const { t } = useTranslation();

  return (
    <Fab
      aria-label={t("settings.open")}
      onClick={onClick}
      data-testid="settings-button"
      sx={{
        position: "fixed",
        top: 16,
        left: 16,
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <SettingsIcon />
    </Fab>
  );
};
