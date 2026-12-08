class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    // early return : lengths are different
    // "eat", "ate"
    // create a frequency array of 26 english letters 
    isAnagram(s, t) {
        if(s.length !== t.length) return false; 
        const freq = new Array(26).fill(0);
        for (let i = 0; i < s.length; i++) {
            freq[s.charCodeAt(i) - "a".charCodeAt(0)]++;
            freq[t.charCodeAt(i) - "a".charCodeAt(0)]--;
        }
        // loop over freq and find if any element is not zero
        for (let f of freq) {
            if (f !== 0) return false;
        }
        return true; 
    }
}
