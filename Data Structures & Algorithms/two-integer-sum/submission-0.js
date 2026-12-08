class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */

    // 1. create a map 
    // 2. iterate over the loop O(n) for every number 
    // 3. if the map has the complement of the current number : 
    // 3.1. return both indices 
    // 3.2 otherwise add to the map with key(num), value(index)
    twoSum(nums, target) {
        const map = new Map(); 
        for(let i =0; i< nums.length;i++){
            const complement = target - nums[i]; 
            if(map.has(complement) && map.get(complement) < i){
                return [map.get(complement), i]; 
            }
            map.set(nums[i], i); 
        }
        return []; 
    }
}
