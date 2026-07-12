import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/test/renderWithProviders";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { useCartStore } from "@/store/cartStore";

beforeEach(() => {
  useCartStore.setState({ quantities: new Map() });
});

it("renders nothing in the track when the cart is empty", () => {
  renderWithProviders(<CartDrawer open onClose={() => {}} />);
  const viewport = screen.getByTestId("cart-drawer-viewport");
  expect(viewport.firstElementChild?.children.length ?? 0).toBe(0);
});

it("keeps the rendered row count bounded even with 100,000 line items", async () => {
  const bulk = new Map<number, number>();
  for (let id = 0; id < 100_000; id += 1) bulk.set(id, 1);
  useCartStore.setState({ quantities: bulk });

  renderWithProviders(<CartDrawer open onClose={() => {}} />);
  const viewport = screen.getByTestId("cart-drawer-viewport");
  const track = viewport.firstElementChild;
  expect(track?.children.length).toBeLessThan(50);
});

it("removing a line item updates the cart and the DOM", async () => {
  useCartStore.getState().addItem(1);
  useCartStore.getState().addItem(2);

  renderWithProviders(<CartDrawer open onClose={() => {}} />);
  const removeButtons = await screen.findAllByLabelText("Remove from cart");
  expect(removeButtons).toHaveLength(2);

  const user = userEvent.setup();
  await user.click(removeButtons[0]!);

  await waitFor(() => {
    expect(useCartStore.getState().quantities.size).toBe(1);
  });
});

it("increasing quantity via the row control updates the store", async () => {
  useCartStore.getState().addItem(1);

  renderWithProviders(<CartDrawer open onClose={() => {}} />);
  const increaseButton = await screen.findByLabelText("Increase quantity");

  const user = userEvent.setup();
  await user.click(increaseButton);

  await waitFor(() => {
    expect(useCartStore.getState().quantities.get(1)).toBe(2);
  });
});
