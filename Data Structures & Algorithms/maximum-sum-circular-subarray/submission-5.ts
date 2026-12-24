class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubarraySumCircular(nums: number[]): number {
        let globalMax = nums[0], globalMin = nums[0];
        let currMin = nums[0], currMax = nums[0];

        let total = nums[0];

        for (let i = 1; i < nums.length; i++) {
            const n = nums[i];
            currMax = Math.max(currMax + n, n);
            globalMax = Math.max(globalMax, currMax);

            currMin = Math.min(currMin + n, n);
            globalMin = Math.min(globalMin, currMin);

            total += n;
        }

        if (globalMax < 0) {
            return globalMax;
        }

        return Math.max(globalMax, total - globalMin);

    }
}
