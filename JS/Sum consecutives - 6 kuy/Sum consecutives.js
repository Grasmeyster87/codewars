function sumConsecutives(s) {
  return s.reduce((acc, curr, i) => {
    // Якщо поточний елемент такий самий, як попередній, 
    // додаємо його до останнього елемента в результаті (acc)
    if (curr === s[i - 1]) {
      acc[acc.length - 1] += curr;
    } else {
      // Якщо елемент відрізняється, просто додаємо його в масив
      acc.push(curr);
    }
    return acc;
  }, []);
}
module.exports = sumConsecutives;