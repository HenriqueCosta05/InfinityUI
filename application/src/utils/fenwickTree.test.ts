import { FenwickTree } from "@/utils/fenwickTree";

function naivePrefixSums(values: number[]): number[] {
  const sums: number[] = [0];
  for (const value of values) {
    sums.push(sums[sums.length - 1]! + value);
  }
  return sums;
}

describe("FenwickTree", () => {
  it("computes prefix sums matching a naive running total", () => {
    const values = [10, 20, 30, 40, 50];
    const tree = FenwickTree.fromValues(values);
    const expected = naivePrefixSums(values);

    for (let i = 0; i <= values.length; i += 1) {
      expect(tree.prefixSum(i)).toBe(expected[i]);
    }
  });

  it("reflects point updates in later prefix sums", () => {
    const tree = FenwickTree.fromValues([10, 10, 10, 10]);
    tree.update(1, 25); // item 1 grows from 10 to 35

    expect(tree.prefixSum(1)).toBe(10);
    expect(tree.prefixSum(2)).toBe(45);
    expect(tree.prefixSum(4)).toBe(65);
    expect(tree.total()).toBe(65);
  });

  it("finds the item index containing a given offset", () => {
    const tree = FenwickTree.fromValues([10, 20, 30, 40]);
    // starts: item0@0, item1@10, item2@30, item3@60, end@100
    expect(tree.findIndexForOffset(0)).toBe(0);
    expect(tree.findIndexForOffset(9)).toBe(0);
    expect(tree.findIndexForOffset(10)).toBe(1);
    expect(tree.findIndexForOffset(29)).toBe(1);
    expect(tree.findIndexForOffset(30)).toBe(2);
    expect(tree.findIndexForOffset(99)).toBe(3);
  });

  it("stays correct at 1M-item scale with O(log n) queries", () => {
    const count = 1_000_000;
    const values = new Array<number>(count).fill(50);
    const tree = FenwickTree.fromValues(values);

    expect(tree.total()).toBe(count * 50);
    expect(tree.prefixSum(count)).toBe(count * 50);
    expect(tree.findIndexForOffset(count * 50 - 1)).toBe(count - 1);
  });
});
