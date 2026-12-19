class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        let result: number[] = [];

        let prefix = 1;
        for (let i = 0; i < nums.length; i++) {
            prefix *= (nums[i - 1] ?? 1)
            result.push(prefix)
        }

        let postfix = 1;
        for (let i = nums.length - 1; i >= 0; i--) {
            result[i] *= postfix
            postfix *= nums[i]
        }

        return result;
    }
}
