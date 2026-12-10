class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {

        let sett = new Set<number>();

        for(let i=0; i<nums.length; i++){
            const num = nums[i];
            if(sett.has(num)) return true;
            sett.add(num);
        }

        return false; 
    }
}
