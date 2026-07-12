import { screen } from "@testing-library/react";
import { renderWithProviders } from "@/test/renderWithProviders";
import App from "./App";

it("renders the first products of the infinite feed", async () => {
  renderWithProviders(<App />);
  expect(await screen.findByText(/#0/)).toBeVisible();
});
