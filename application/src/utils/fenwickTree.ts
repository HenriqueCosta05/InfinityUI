export class FenwickTree {
  private readonly tree: Float64Array;
  private readonly size: number;

  constructor(size: number) {
    this.size = size;
    this.tree = new Float64Array(size + 1);
  }

  static fromValues(values: ArrayLike<number>): FenwickTree {
    const tree = new FenwickTree(values.length);
    for (let i = 0; i < values.length; i += 1) {
      tree.tree[i + 1] = tree.tree[i + 1]! + values[i]!;
    }
    for (let i = 1; i <= tree.size; i += 1) {
      const parent = i + (i & -i);
      if (parent <= tree.size) {
        tree.tree[parent]! += tree.tree[i]!;
      }
    }
    return tree;
  }

  update(index: number, delta: number): void {
    if (delta === 0) return;
    for (let i = index + 1; i <= this.size; i += i & -i) {
      this.tree[i]! += delta;
    }
  }

  /** Sum of values[0..index), i.e. the start offset of item `index`. */
  prefixSum(index: number): number {
    let sum = 0;
    for (let i = Math.min(index, this.size); i > 0; i -= i & -i) {
      sum += this.tree[i]!;
    }
    return sum;
  }

  total(): number {
    return this.prefixSum(this.size);
  }

  /** Largest index whose prefixSum(index) <= offset. */
  findIndexForOffset(offset: number): number {
    let index = 0;
    let remaining = offset;
    let pw = 1;
    while (pw * 2 <= this.size) pw *= 2;
    for (; pw > 0; pw = Math.floor(pw / 2)) {
      const next = index + pw;
      if (next <= this.size && this.tree[next]! <= remaining) {
        index = next;
        remaining -= this.tree[next]!;
      }
    }
    return index;
  }
}
