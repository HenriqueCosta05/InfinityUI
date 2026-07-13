import { act, screen } from "@testing-library/react";
import { renderWithProviders } from "@/test/renderWithProviders";
import App from "./App";

it("renders the first products of the infinite feed", async () => {
  // The feed's cells suspend synchronously on first paint, so render must
  // happen inside an awaited async act() for the post-fetch retry to flush.
  await act(async () => {
    renderWithProviders(<App />);
  });
  expect(await screen.findByText(/#0/)).toBeVisible();
});
