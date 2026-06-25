class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        s = s.toLowerCase();

        if(s.length === 0) return false; 

        let left: number = 0;
        let right: number = s.length - 1; 

        const checkAlphaNumeric = (s: string) => {
        if(
            (s.charCodeAt(0) >= 48 && s.charCodeAt(0) <= 57) || 
            (s.charCodeAt(0) >= 65 && s.charCodeAt(0) <= 90) ||
            (s.charCodeAt(0) >= 97 && s.charCodeAt(0) <= 122)
            ) {
                return true
            } else {
                return false
            }
        }

        while(right>left) {
            while(left < right && !checkAlphaNumeric(s[left])){
                left++; 
            }
            while(right > left && !checkAlphaNumeric(s[right])){
                right--; 
            }

            if(s[right] != s[left]) {
                return false; 
            }

            left++; 
            right--; 
        }

        return true; 
    }
}
