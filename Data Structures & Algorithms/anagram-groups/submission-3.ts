class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        let group = new Map<string, string[]>();

        for (const word of strs) {
            // 1. Creamos la clave ordenando las letras
            const key: string = word.split('').sort().join('').toLowerCase();

            // 2. Obtenemos el arreglo actual o iniciamos uno vacío
            const currentGroup = group.get(key) ?? [];
            currentGroup.push(word);

            // 3. Guardamos el grupo actualizado en el Map
            group.set(key, currentGroup);
        }

        return Array.from(group.values());
    }
}
