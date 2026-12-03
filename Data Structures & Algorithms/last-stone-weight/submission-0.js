class NMaxHeap {
    constructor(values = []) {
        this.heap = [0, ...values];
        for (let i = Math.floor(this.size() / 2); i >= 1; i--) this.percolateDown(i);
    }
    push(val) {
        this.heap.push(val);
        this.percolateUp(this.size());
    }
    pop() {
        if (this.isEmpty()) return undefined;
        if (this.size() === 1) return this.heap.pop();
        const max = this.heap[1];
        this.heap[1] = this.heap.pop();
        this.percolateDown(1);
        return max;
    }
    isEmpty() {
        return this.size() === 0;
    }
    size() {
        return this.heap.length - 1;
    }

    percolateUp(i) {
        let p = this.parent(i);
        while (p > 0 && this.heap[i] > this.heap[p]) {
            this.swap(i, p);
            i = p;
            p = this.parent(i);
        }
    }
    percolateDown(i) {
        while (this.left(i) <= this.size()) {
            const child = this.priorityChild(this.left(i), this.right(i));
            if (this.heap[i] >= this.heap[child]) break;
            this.swap(i, child);
            i = child;
        }
    }
    priorityChild(l, r) {
        return r <= this.size() && this.heap[r] > this.heap[l] ? r : l;
    }
    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }
    parent(i) {
        return i >> 1;
    }
    left(i) {
        return 2 * i;
    }
    right(i) {
        return 2 * i + 1;
    }
}

class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        const heap = new NMaxHeap(stones);
        while (heap.size() > 1) {
            const diff = heap.pop() - heap.pop();
            if (diff > 0) heap.push(diff);
        }
        return heap.isEmpty() ? 0 : heap.pop();
    }
}
