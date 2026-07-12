import { mulberry32 } from "@/utils/prng";

export interface SettingsHeaderRow {
  type: "header";
  rowId: number;
  title: string;
}

export interface SettingsItemRow {
  type: "item";
  rowId: number;
  settingId: number;
  label: string;
  defaultEnabled: boolean;
}

export type SettingsRow = SettingsHeaderRow | SettingsItemRow;

const GROUP_COUNT = 30;
const ITEMS_PER_GROUP = 60;

const TOPICS = [
  "Account",
  "Notifications",
  "Privacy",
  "Appearance",
  "Accessibility",
  "Performance",
  "Network",
  "Storage",
  "Security",
  "Integrations",
];

const ACTIONS = [
  "Enable",
  "Show",
  "Allow",
  "Sync",
  "Auto-refresh",
  "Mute",
  "Highlight",
  "Compress",
  "Cache",
  "Preload",
];

const SUBJECTS = [
  "push notifications",
  "background sync",
  "analytics",
  "location access",
  "dark mode",
  "animations",
  "high contrast",
  "offline mode",
  "beta features",
  "diagnostics",
  "auto-save",
  "spell check",
  "read receipts",
  "typing indicators",
  "link previews",
];

function groupTitle(groupIndex: number): string {
  const topic = TOPICS[groupIndex % TOPICS.length]!;
  const suffix = Math.floor(groupIndex / TOPICS.length) + 1;
  return suffix > 1 ? `${topic} ${suffix}` : topic;
}

function itemLabel(seed: number, settingId: number): string {
  const random = mulberry32(seed + settingId);
  const action = ACTIONS[Math.floor(random() * ACTIONS.length)]!;
  const subject = SUBJECTS[Math.floor(random() * SUBJECTS.length)]!;
  return `${action} ${subject}`;
}

export function generateSettingsRows(seed = 1): SettingsRow[] {
  const rows: SettingsRow[] = [];
  let settingId = 0;

  for (let group = 0; group < GROUP_COUNT; group += 1) {
    rows.push({
      type: "header",
      rowId: rows.length,
      title: groupTitle(group),
    });

    for (let item = 0; item < ITEMS_PER_GROUP; item += 1) {
      const defaultEnabled = mulberry32(seed + settingId + 1_000_000)() > 0.5;
      rows.push({
        type: "item",
        rowId: rows.length,
        settingId,
        label: itemLabel(seed, settingId),
        defaultEnabled,
      });
      settingId += 1;
    }
  }

  return rows;
}
