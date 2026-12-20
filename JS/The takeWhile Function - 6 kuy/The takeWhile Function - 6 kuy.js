/*function isEven(num) {
    return num % 2 === 0;
}

function isOdd(num) {
    return num % 2 !== 0;
}

 function takeWhile(arr, pred) {
    const result = [];

    for (const el of arr) {
        if (!pred(el)) {
            break;
        }

        result.push(el);
    }

    return result;
}
} */
const takeWhile = (arr, pred) =>
    arr.filter((_, i) => arr.slice(0, i + 1).every(pred));

//console.log(takeWhile([2, 6, 4, 10, 1, 5, 4, 3], isEven)); // [2,6,4,10]

module.exports = takeWhile;
