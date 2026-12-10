class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {

        let s1 = new Map<string, number>();
        let t1 = new Map<string, number>();

        if (s.length !== t.length) return false

        for (let i = 0; i < s.length; i++) {
            const charS = s[i];
            const charT = t[i];

            s1.set(charS, (s1.get(charS) ?? 0) + 1);
            t1.set(charT, (t1.get(charT) ?? 0) + 1); 
            
        }

        for (const [clave, valor] of s1) {
            if (t1.get(clave) !== valor) {
                return false;
            }
        }

        return true;
    }
}
