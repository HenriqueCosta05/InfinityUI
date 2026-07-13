import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PerfHud } from "@/features/perfHud/PerfHud";
import { usePerfHudStore } from "@/store/perfHudStore";
import { renderWithProviders } from "@/test/renderWithProviders";

beforeEach(() => {
  usePerfHudStore.setState({
    visible: false,
    fps: 0,
    commitCount: 0,
    lastCommitMs: 0,
  });
});

it("hides the stats panel until the toggle is clicked", async () => {
  renderWithProviders(<PerfHud />);

  expect(screen.queryByTestId("perf-hud-panel")).not.toBeInTheDocument();

  const user = userEvent.setup();
  await user.click(screen.getByTestId("perf-hud-toggle"));

  expect(screen.getByTestId("perf-hud-panel")).toBeInTheDocument();
});

it("renders commit stats recorded through the store", async () => {
  renderWithProviders(<PerfHud />);

  usePerfHudStore.getState().recordCommit(4.2);
  usePerfHudStore.getState().recordCommit(2.1);

  const user = userEvent.setup();
  await user.click(screen.getByTestId("perf-hud-toggle"));

  expect(screen.getByText("Commits: 2")).toBeInTheDocument();
  expect(screen.getByText("Last commit: 2.1 ms")).toBeInTheDocument();
});
