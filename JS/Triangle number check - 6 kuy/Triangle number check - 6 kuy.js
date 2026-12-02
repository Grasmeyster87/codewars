/*function isTriangleNumber(number) {
    if (number == 0 || number == 1) {
        return true;
    }
    let floor = 1;
    let sum = 0;
    while (sum < number) {
        for (let j = 0; j <floor; j++) {
            sum += 1;
        }
        floor ++;
    }
    return sum == number;
};*/

function isTriangleNumber(number) {
    if (number == 0 || number == 1) {
        return true;
    }
    let floor = 2;
    let sum = 3;
    while (sum < number) {
        floor ++;
        sum += floor;
    }
    return sum == number;
}

/* console.log(isTriangleNumber(946980), false);
console.log(isTriangleNumber(6), true);
console.log(isTriangleNumber(2098176), true); */
module.exports = isTriangleNumber;
