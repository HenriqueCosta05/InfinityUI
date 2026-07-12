import { generateProduct, generateProducts } from "@/data/generator";

describe("generateProduct", () => {
  it("is deterministic for the same seed and index", () => {
    expect(generateProduct(1, 42)).toEqual(generateProduct(1, 42));
  });

  it("produces different products for different indexes", () => {
    expect(generateProduct(1, 1)).not.toEqual(generateProduct(1, 2));
  });

  it("produces different products for different seeds", () => {
    expect(generateProduct(1, 1)).not.toEqual(generateProduct(2, 1));
  });

  it("assigns the requested index as id", () => {
    expect(generateProduct(1, 777).id).toBe(777);
  });
});

describe("generateProducts", () => {
  it("generates the requested count starting at the given offset", () => {
    const products = generateProducts(5, 100, 1);
    expect(products).toHaveLength(5);
    expect(products.map((product) => product.id)).toEqual([
      100, 101, 102, 103, 104,
    ]);
  });

  it("stays deterministic across calls", () => {
    expect(generateProducts(3, 0, 9)).toEqual(generateProducts(3, 0, 9));
  });
});
