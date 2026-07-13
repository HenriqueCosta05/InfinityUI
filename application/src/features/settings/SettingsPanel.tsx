import { useRef } from "react";
import Drawer from "@mui/material/Drawer";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { generateSettingsRows } from "@/data/settingsGenerator";
import {
  SettingsHeaderRow,
  SettingsItemRow,
  SettingsPanelTrack,
  SettingsPanelViewport,
} from "@/features/settings/SettingsPanel.style";
import { useVirtualizer } from "@/hooks/useVirtualizer";
import { useSettingsStore } from "@/store/settingsStore";

const HEADER_HEIGHT = 40;
const ITEM_HEIGHT = 56;
const SEED = 1;

const ROWS = generateSettingsRows(SEED);

function rowSize(index: number): number {
  return ROWS[index]?.type === "header" ? HEADER_HEIGHT : ITEM_HEIGHT;
}

export interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
}

export const SettingsPanel = ({ open, onClose }: SettingsPanelProps) => {
  const { t } = useTranslation();
  const scrollElementRef = useRef<HTMLDivElement | null>(null);
  const overrides = useSettingsStore((state) => state.overrides);
  const toggle = useSettingsStore((state) => state.toggle);

  const { virtualItems, totalSize } = useVirtualizer({
    count: ROWS.length,
    itemSize: rowSize,
    scrollElementRef,
  });

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      data-testid="settings-panel"
    >
      <Typography
        variant="h6"
        sx={{
          py: 3,
          pr: 3,
          pl: "88px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {t("settings.title")}
      </Typography>
      <SettingsPanelViewport
        ref={scrollElementRef}
        data-testid="settings-panel-viewport"
        sx={{ width: 360 }}
      >
        <SettingsPanelTrack totalSize={totalSize}>
          {virtualItems.map((virtualItem) => {
            const row = ROWS[virtualItem.index];
            if (!row) return null;

            if (row.type === "header") {
              return (
                <SettingsHeaderRow
                  key={row.rowId}
                  start={virtualItem.start}
                  size={virtualItem.size}
                >
                  <Typography variant="subtitle2">{row.title}</Typography>
                </SettingsHeaderRow>
              );
            }

            const enabled = overrides.get(row.settingId) ?? row.defaultEnabled;

            return (
              <SettingsItemRow
                key={row.rowId}
                start={virtualItem.start}
                size={virtualItem.size}
              >
                <Typography variant="body2">{row.label}</Typography>
                <Switch
                  checked={enabled}
                  onChange={() => toggle(row.settingId, row.defaultEnabled)}
                  slotProps={{
                    input: {
                      "aria-label": t("settings.toggle", {
                        label: row.label,
                      }),
                    },
                  }}
                />
              </SettingsItemRow>
            );
          })}
        </SettingsPanelTrack>
      </SettingsPanelViewport>
    </Drawer>
  );
};
