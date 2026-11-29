class Solution {
    /**
     * @param {string} pattern
     * @return {string}
     */
    smallestNumber(pattern) {
        const n = pattern.length;
        const path = [];
        const used = new Set();

        const dfs = function () {
            if (path.length === n + 1) {
                return true;
            }

            let lo = 1,
                hi = 9;
            if (path.length > 0) {
                const prev = path.at(-1);
                if (pattern[path.length - 1] === "I") lo = prev + 1;
                else hi = prev - 1;
            }

            for (let d = lo; d <= hi; d++) {
                if (used.has(d)) continue;
                path.push(d);
                used.add(d);
                if (dfs()) return true;
                path.pop();
                used.delete(d);
            }
            return false;
        };

        dfs();
        return path.join("");
    }
}
