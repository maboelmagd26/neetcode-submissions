class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map(); 
        // generate a sortedKey for each group 
        // if the map has it we will push to the arr
        // create an empty and add the first to it 
        for(let i = 0; i < strs.length; i++){
            const sortedKey = [...strs[i]].sort().join(""); 
            if(!map.has(sortedKey)){
                map.set(sortedKey, []); 
            }
            map.get(sortedKey).push(strs[i]); 
        }
        return [...map.values()];
    }
}
