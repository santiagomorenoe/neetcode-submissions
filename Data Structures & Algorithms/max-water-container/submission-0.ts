class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let left = 0; 
        let right = heights.length - 1; 

        let currentArea = 0; 
        let maxArea = 0; 

        while(left < right){
            currentArea = (right - left) * Math.min(heights[right], heights[left]);
            if(currentArea > maxArea) maxArea = currentArea 
            // maxArea = Math.max(currentArea, maxArea)

            if(heights[left] < heights[right]){
                left++;
            } else {
                right--; 
            }
        }

        return maxArea; 
    }
}
