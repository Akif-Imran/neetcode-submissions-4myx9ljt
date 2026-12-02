class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    constructor(k, nums) {
        this.heap = [0];
        this.k = k;
        for (let i = 0; i < nums.length; i++) {
            this.add(nums[i]);
            // console.log("adding: ", this.heap, this.size(), this.k);
        }
    }

    isEmpty() {
        return this.heap.length === 1;
    }
    size() {
        return this.heap.length - 1;
    }

    /**
     * @param {number} val
     * @return {number}
     */
    add(val) {
        if (this.size() < this.k) {
            this.heap.push(val);
            this.percolateUp(this.size());
            return this.heap[1];
        }
        if (val < this.heap[1]) return this.heap[1];
        this.heap[1] = val;
        this.percolateDown();
        return this.heap[1];
    }
    percolateDown(index = 1) {
        while (this.left(index) <= this.size()) {
            const child = this.priorityChild(this.left(index), this.right(index));
            if (this.heap[child] >= this.heap[index]) {
                break;
            }
            this.swap(child, index);
            index = child;
        }
    }

    percolateUp(index) {
        let p = this.parent(index);
        while (index > 1 && this.heap[index] < this.heap[p]) {
            this.swap(p, index);
            index = p;
            p = this.parent(index);
        }
    }

    priorityChild(l, r) {
        return r <= this.size() && this.heap[r] < this.heap[l] ? r : l;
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
