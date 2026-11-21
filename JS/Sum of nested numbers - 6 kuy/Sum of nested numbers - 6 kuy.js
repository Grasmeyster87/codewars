function sumNestedNumbers(arr) {
    let result = 0;
    let count = 0;

    const degree = function (el, eldegree) {
        result += el ** eldegree;
    };

    const tokens = JSON.stringify(arr).match(/\[|\]|-?\d+(\.\d+)?/g);
    for (let i = 0; i < tokens.length; i++) {
        if (tokens[i] === '[') {
            count++;
        } else if (tokens[i] === ']') {
            count--;
        } else {
            degree(Number(tokens[i]), count);
        }
    }

    return result;
}

/*
function sumNestedNumbers(arr, level = 1) {
  return arr.reduce(
    (sum, el) => sum + (Array.isArray(el) ? sumNestedNumbers(el, level + 1) : el ** level),
    0
  );
}
  function sumNestedNumbers(arr, level = 1) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    const el = arr[i];
    sum += Array.isArray(el) ? sumNestedNumbers(el, level + 1) : el ** level;
  }
  return sum;
}
*/
console.log(sumNestedNumbers([1, [2], 3, [4, [5]]])); // 149
module.exports = sumNestedNumbers;
