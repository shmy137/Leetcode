
var groupAnagrams = function(strs) {
    // console.log(strs)
let result = {};
    for(let word of strs){

        let key = word.split("").sort().join("");
        if(!result[key]){
            result[key] = [];
        }
        result[key].push(word)
    }
   return Object.values(result)
};
groupAnagrams(["eat","tea","tan","ate","nat","bat"])