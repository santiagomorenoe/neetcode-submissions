class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        let left = -1; 
        let right = nums.length; 
        
        while(right - left > 1){

            const mid = Math.floor(left + (right - left) / 2);

            if(nums[mid] > target){
                right = mid; 
            } else {
                left = mid; 
            }
        }

        if(left >= 0 && nums[left] === target){
            return left
        } 

        return -1;
    }
}
