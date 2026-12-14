var thirdMax = function (nums) {
    let newnum = [...new Set(nums)]

    let largest = -Infinity;
    let secondlargest = -Infinity;
    let thirdlargest = -Infinity;

    for (i = 0; i < newnum.length; i++) {
        if (newnum[i] >= largest) {
            thirdlargest = secondlargest
            secondlargest = largest;
            largest = newnum[i]
        }
        else if (newnum[i] > secondlargest && newnum[i] !== largest) {
            thirdlargest = secondlargest;
            secondlargest = newnum[i]
        }
        else if (newnum[i] > thirdlargest && newnum[i] !== secondlargest) {
            thirdlargest = newnum[i]
        }

    }

    return thirdlargest === -Infinity ? largest : thirdlargest;
}