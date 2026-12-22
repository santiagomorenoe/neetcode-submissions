class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        let count = new Map<number, number>();
        let bucket: number[][] = Array.from({ length: nums.length + 1 }, () => [])

        for(let i=0; i<nums.length; i++){
            const n = nums[i];
            count.set(n, (count.get(n) ?? 0) + 1); 
        }

        for(const [num, freq] of count.entries()){
            bucket[freq].push(num);
        }

        let res: number[] = [];
        for(let i=bucket.length - 1; i>0; i--){
            for(const n of bucket[i]){
                res.push(n);
                if(res.length === k) return res;
            }
        }
    }
}
