import { useSettingsStore } from "./settingsStore";

beforeEach(() => {
  useSettingsStore.setState({ overrides: new Map() });
});

describe("settingsStore", () => {
  it("flips a setting from its default to the opposite value", () => {
    useSettingsStore.getState().toggle(1, true);
    expect(useSettingsStore.getState().overrides.get(1)).toBe(false);
  });

  it("flips back to the default on a second toggle", () => {
    useSettingsStore.getState().toggle(1, true);
    useSettingsStore.getState().toggle(1, true);
    expect(useSettingsStore.getState().overrides.get(1)).toBe(true);
  });

  it("tracks overrides independently per settingId", () => {
    useSettingsStore.getState().toggle(1, false);
    useSettingsStore.getState().toggle(2, true);
    expect(useSettingsStore.getState().overrides.get(1)).toBe(true);
    expect(useSettingsStore.getState().overrides.get(2)).toBe(false);
  });
});
