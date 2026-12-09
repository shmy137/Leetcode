var findTheDifference = function (s, t) {
    let count = {};

    for (let char of t) {
        count[char] = (count[char] || 0) + 1;
    }
    for (let char of s) {
        count[char]--
    }
    for (let char in count) {
        if (count[char] > 0) {

            return char;
        }
    }
};

console.log(findTheDifference("abcd", "abcde"));