import { Suspense } from "react";
import { act, screen } from "@testing-library/react";
import { ProductCell } from "@/components/ProductCell/ProductCell";
import { renderWithProviders } from "@/test/renderWithProviders";

it("suspends behind a fallback, then renders the resolved product", async () => {
  // The initial render suspends synchronously (use() throws before paint), so
  // it must happen inside an awaited async act() — otherwise React's retry
  // after the chunk promise resolves never flushes to the DOM in jsdom.
  await act(async () => {
    renderWithProviders(
      <Suspense fallback="loading">
        <ProductCell index={0} />
      </Suspense>,
    );
  });

  expect(await screen.findByText(/#0/)).toBeVisible();
});
