class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    //check if the set has the number before if yes: return true otherwise add to the set
    // O(n) space, O(n) time 
    // steps: create a set to store num
    // create a loop to iterate over the elements
    // if the set has then return true
    // otherwise add to the set 
    hasDuplicate(nums) {
        const seen = new Set();
        for (let num of nums) {
            if (seen.has(num)) return true;
            seen.add(num);
        }
        return false; 
    }
}
