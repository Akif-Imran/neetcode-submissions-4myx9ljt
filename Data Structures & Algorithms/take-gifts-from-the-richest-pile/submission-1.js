class MaxHeap {
    constructor(nums) {
        this.heap = [0, ...nums];
        this.heapify();
    }
    push(val) {
        this.heap.push(val);
        this.percolateUp(this.size());
    }
    pop() {
        if (this.size() === 1) return this.heap.pop();
        const max = this.heap[1];
        this.heap[1] = this.heap.pop();
        this.percolateDown(1);
        return max;
    }
    heapify() {
        for (let i = Math.floor(this.size() / 2); i >= 1; i--) {
            this.percolateDown(i);
        }
    }
    percolateUp(i) {
        while (i >= 1) {
            const p = this.parent(i);
            if (this.heap[p] >= this.heap[i]) break;
            this.swap(i, p);
            i = p;
        }
    }
    percolateDown(i) {
        while (this.left(i) <= this.size()) {
            const c = this.priorityChild(this.left(i), this.right(i));
            if (this.heap[c] <= this.heap[i]) break;
            this.swap(c, i);
            i = c;
        }
    }
    isEmpty() {
        return this.size() === 0;
    }
    size() {
        return this.heap.length - 1;
    }
    priorityChild(l, r) {
        return r <= this.size() && this.heap[r] > this.heap[l] ? r : l;
    }
    swap(i, j) {
        const temp = this.heap[i];
        this.heap[i] = this.heap[j];
        this.heap[j] = temp;
    }
    parent(i) {
        return Math.floor(i / 2);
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
     * @param {number[]} gifts
     * @param {number} k
     * @return {number}
     */
    pickGifts(gifts, k) {
        const heap = new MaxHeap(gifts);
        for (let i = 0; i < k; i++) {
            heap.push(Math.floor(Math.sqrt(heap.pop())));
        }
        let sum = 0;
        while (!heap.isEmpty()) {
            sum += heap.pop();
        }
        return sum;
    }
}
