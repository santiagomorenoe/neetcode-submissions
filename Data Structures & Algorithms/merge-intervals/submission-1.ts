class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals: number[][]): number[][] {
        let sortedI = intervals.sort( (a, b) => a[0] - b[0]); 

        let output = [sortedI[0]];
        for(const [start, end] of sortedI.slice(1)){

            let lastEndIntervalValue = output[output.length - 1][1];
            if(start <= lastEndIntervalValue){
                output[output.length - 1][1] = Math.max(lastEndIntervalValue, end);
            } else {
                output.push([start, end]);
            }
        }

        return output; 
    }
}
