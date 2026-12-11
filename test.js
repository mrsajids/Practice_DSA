/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function (s) {
    // optimized solution
    s = s.trim();
    const arr = s.split(" ");
    return arr[arr.length - 1].length;


};

let s = "   fly me   to     the moon  ";
console.log(lengthOfLastWord(s))