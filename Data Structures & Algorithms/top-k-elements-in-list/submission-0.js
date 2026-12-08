class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    // create a hash map that stores the occurences of the num
    // if the hash has the number before it will increment by one
    // if not it will start with 0 
    // transform it to an array of [key, value] pairs with map.entries
    // sort them by the higher occurences of the number 
    // slice it to k and return the first of each in an arr
    // time : O(n log n), space: O(n)
    topKFrequent(nums, k) {
        const map = new Map(); // O(1) empty
        for(let num of nums){ // O(n) loop 
            map.set(num, (map.get(num) ?? 0) + 1); // O(1) lookup 
        }
        const freqPairsArr = [...map.entries()]; // O(n) 
        freqPairsArr.sort((a,b) => b[1] - a[1]); // O(n log n)
        return freqPairsArr.slice(0,k).map(e => e[0]);  // O(k)
    }
}
