class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isAlphaNumeric(letter) {
        const charCode = letter.toLowerCase().charCodeAt(0);
        return (charCode >= 48 && charCode <= 57) || (charCode >= 97 && charCode <= 122)
    }

    isPalindrome(s) {
        let left = 0, right = s.length - 1;
        // O(n) Time, O(1) space
        while (left < right) {
            if (!this.isAlphaNumeric(s[left])) {
                left++;
                continue;
            }
            if (!this.isAlphaNumeric(s[right])) {
                right--;
                continue;
            }
            if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
            left++;
            right--;
        }
        return true;
    }
}
