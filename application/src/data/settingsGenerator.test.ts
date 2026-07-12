import { generateSettingsRows } from "@/data/settingsGenerator";

describe("generateSettingsRows", () => {
  it("is deterministic for the same seed", () => {
    expect(generateSettingsRows(1)).toEqual(generateSettingsRows(1));
  });

  it("produces a header row followed by its group's item rows", () => {
    const rows = generateSettingsRows(1);
    expect(rows[0]?.type).toBe("header");
    expect(rows[1]?.type).toBe("item");
  });

  it("assigns sequential rowIds matching array position", () => {
    const rows = generateSettingsRows(1);
    rows.forEach((row, index) => {
      expect(row.rowId).toBe(index);
    });
  });

  it("assigns sequential settingIds across item rows only", () => {
    const rows = generateSettingsRows(1);
    const settingIds = rows
      .filter((row) => row.type === "item")
      .map((row) => row.settingId);
    expect(settingIds).toEqual(settingIds.map((_, index) => index));
  });

  it("produces hundreds of rows across multiple groups", () => {
    const rows = generateSettingsRows(1);
    const headerCount = rows.filter((row) => row.type === "header").length;
    expect(headerCount).toBeGreaterThan(1);
    expect(rows.length).toBeGreaterThan(500);
  });
});
