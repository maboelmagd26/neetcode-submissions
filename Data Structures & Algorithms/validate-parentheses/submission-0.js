class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const mappings = {
            ")": "(",
            "}": "{",
            "]": "[",
        };
        const stack = [];
        // find the opening bracket of the current closing
        for (const ch of s) {
            if (mappings[ch]) {
                // # starts with a closing bracket
                const stackTop = stack.length ? stack.pop() : "#";
                if (stackTop !== mappings[ch]) return false;
            } else {
                stack.push(ch); // add the opening to stack
            }
        }
        // just pushed a bunch of just opening brackets will not be poped (no closing brackets for them)
        return stack.length == 0;
    }
}
