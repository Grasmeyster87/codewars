function sortArray(array) {
  const oddNumbers = array
    .filter((number) => number % 2 !== 0)
    .sort((a, b) => a - b);

  let oddIndex = 0;

  return array.map((number) =>
    number % 2 === 0 ? number : oddNumbers[oddIndex++]
  );
}
module.exports = sortArray;