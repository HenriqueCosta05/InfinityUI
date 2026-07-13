import { act, screen } from "@testing-library/react";
import { renderWithProviders } from "@/test/renderWithProviders";
import { ProductFeed } from "@/views/ProductFeed/ProductFeed";

it("keeps rendered DOM row count bounded at 1,000,000-item scale", async () => {
  // The grid's cells suspend synchronously on first paint (use() throws
  // before the chunk resolves), so render must happen inside an awaited
  // async act() for the post-fetch retry to flush in jsdom.
  await act(async () => {
    renderWithProviders(<ProductFeed />);
  });

  await screen.findByText(/#0/);

  const viewport = screen.getByTestId("product-feed-viewport");
  const track = viewport.firstElementChild;
  expect(track?.children.length).toBeLessThan(50);
});
