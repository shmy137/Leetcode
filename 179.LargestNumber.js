var largestNumber = function (nums) {
    let numss = nums.sort((a, b) => {
        return ("" + b + a) - ("" + a + b)
    })
    let result = numss.join("")

    if (result[0] === "0") {
        return "0";
    }

    return result

};