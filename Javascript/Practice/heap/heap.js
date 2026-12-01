class Heap {
  constructor(compare) {
    this.heap = [];
    this.compare = compare;
  }

  get size() {
    this.heap.length;
  }

  peek() {
    return this.heap[0];
  }

  insert(value) {
    this.heap.push(value);
    this.shiftUp(this.heap.length - 1);
  }

  remove() {
    if (this.size === 0) return undefined;

    const root = this.heap[0];
    const last = this.heap.pop();

    if (this.size > 0) {
      this.heap[0] = last;
      this.shiftDown(0);
    }

    return root;
  }

  shiftUp(index) {
    let parent = Math.floor((index - 1) / 2);
    while (index > 0 && this.compare(this.heap[index], this.heap[parent])) {
      [this.heap[index], this.heap[parent]] = [
        this.heap[parent],
        this.heap[index],
      ];
      index = parent;
      parent = Math.floor((index - 1) / 2);
    }
  }

  shiftDown(index) {
    let left = 2 * index + 1;
    let right = 2 * index + 2;
    let target = index;

    if (
      left < this.heap.length &&
      this.compare(this.heap[left], this.heap[target])
    ) {
      target = left;
    }

    if (
      right < this.heap.length &&
      this.compare(this.heap[right], this.heap[target])
    ) {
      target = right;
    }

    if (target !== index) {
      [this.heap[index], this.heap[target]] = [
        this.heap[target],
        this.heap[index],
      ];
      this.shiftDown(target);
    }
  }
}
