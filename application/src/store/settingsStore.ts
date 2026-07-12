import { create } from "zustand";

export interface SettingsState {
  overrides: Map<number, boolean>;
  toggle: (settingId: number, defaultEnabled: boolean) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  overrides: new Map(),
  toggle: (settingId, defaultEnabled) =>
    set((state) => {
      const next = new Map(state.overrides);
      const current = next.get(settingId) ?? defaultEnabled;
      next.set(settingId, !current);
      return { overrides: next };
    }),
}));
