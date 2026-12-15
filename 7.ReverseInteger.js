var reverse = function (x) {
    let num = Math.abs(x);
    let result = num.toString().split("").reverse().join("");
    if (result > 2 ** 31 - 1 ) {
        return 0
    }
    result = x < 0 ? Number(-result) : Number(result)

    return result

};