import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { generateSettingsRows } from "@/data/settingsGenerator";
import { SettingsPanel } from "@/features/settings/SettingsPanel";
import { useSettingsStore } from "@/store/settingsStore";
import { renderWithProviders } from "@/test/renderWithProviders";

beforeEach(() => {
  useSettingsStore.setState({ overrides: new Map() });
});

it("keeps the rendered row count bounded across hundreds of grouped rows", () => {
  renderWithProviders(<SettingsPanel open onClose={() => {}} />);
  const viewport = screen.getByTestId("settings-panel-viewport");
  const track = viewport.firstElementChild;
  expect(track?.children.length).toBeLessThan(100);
});

it("renders the first group's header and items", () => {
  const rows = generateSettingsRows(1);
  const firstHeader = rows.find((row) => row.type === "header");
  const firstItem = rows.find((row) => row.type === "item");

  renderWithProviders(<SettingsPanel open onClose={() => {}} />);

  expect(screen.getByText(firstHeader!.title)).toBeInTheDocument();
  expect(
    screen.getByText((firstItem as { label: string }).label),
  ).toBeInTheDocument();
});

it("toggling a switch flips it away from its default state", async () => {
  const rows = generateSettingsRows(1);
  const firstItem = rows.find((row) => row.type === "item");
  if (firstItem?.type !== "item") throw new Error("expected an item row");

  renderWithProviders(<SettingsPanel open onClose={() => {}} />);
  const switchControl = screen.getByRole("switch", {
    name: `Toggle ${firstItem.label}`,
  });
  expect(switchControl).toHaveProperty("checked", firstItem.defaultEnabled);

  const user = userEvent.setup();
  await user.click(switchControl);

  expect(useSettingsStore.getState().overrides.get(firstItem.settingId)).toBe(
    !firstItem.defaultEnabled,
  );
});
