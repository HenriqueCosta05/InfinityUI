import { useCartStore } from "./cartStore";

beforeEach(() => {
  useCartStore.setState({ quantities: new Map() });
});

describe("cartStore", () => {
  it("adds a new product with quantity 1", () => {
    useCartStore.getState().addItem(42);
    expect(useCartStore.getState().quantities.get(42)).toBe(1);
  });

  it("increments quantity when adding an existing product again", () => {
    useCartStore.getState().addItem(42);
    useCartStore.getState().addItem(42);
    expect(useCartStore.getState().quantities.get(42)).toBe(2);
  });

  it("removes a product entirely", () => {
    useCartStore.getState().addItem(42);
    useCartStore.getState().removeItem(42);
    expect(useCartStore.getState().quantities.has(42)).toBe(false);
  });

  it("setQuantity updates the quantity for an existing product", () => {
    useCartStore.getState().addItem(42);
    useCartStore.getState().setQuantity(42, 5);
    expect(useCartStore.getState().quantities.get(42)).toBe(5);
  });

  it("setQuantity removes the product when quantity drops to zero or below", () => {
    useCartStore.getState().addItem(42);
    useCartStore.getState().setQuantity(42, 0);
    expect(useCartStore.getState().quantities.has(42)).toBe(false);
  });

  it("clear empties the cart", () => {
    useCartStore.getState().addItem(1);
    useCartStore.getState().addItem(2);
    useCartStore.getState().clear();
    expect(useCartStore.getState().quantities.size).toBe(0);
  });

  it("holds a large number of distinct line items", () => {
    const bulk = new Map<number, number>();
    for (let id = 0; id < 100_000; id += 1) bulk.set(id, 1);
    useCartStore.setState({ quantities: bulk });

    useCartStore.getState().addItem(100_000);

    expect(useCartStore.getState().quantities.size).toBe(100_001);
  });
});
