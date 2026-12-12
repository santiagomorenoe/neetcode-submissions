class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        
        let map = new Map<string, string>(); 
        let stack = []; 

        map.set('}', '{');
        map.set(')', '(');
        map.set(']', '[');

        for(let i=0; i<s.length; i++){
            const character = s[i];
            if(map.get(character)){
                if(stack.length > 0 && stack[stack.length - 1] === map.get(character)){
                    stack.pop();
                } else {
                    return false; 
                }
            } else {
                stack.push(character);
            }
        }

        if(stack.length === 0){
            return true;
        }

        return false; 

    }
}
