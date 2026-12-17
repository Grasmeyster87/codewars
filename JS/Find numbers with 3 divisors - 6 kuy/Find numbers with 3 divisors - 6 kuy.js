// floor((10^18)^(1/4)) = 31622
const LIMIT = 31622;
const FOURTH_POWERS = [];
const composite = new Uint8Array(LIMIT + 1);

// Sieve of Eratosthenes: precompute p^4 for every prime p, in ascending order
for (let p = 2; p <= LIMIT; p++) {
  if (composite[p]) continue;
  for (let i = p * p; i <= LIMIT; i += p) composite[i] = 1;
  FOURTH_POWERS.push(BigInt(p) ** 4n);
}

function solution(n, m) {
  // Binary search for the first value >= n
  let lo = 0, hi = FOURTH_POWERS.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (FOURTH_POWERS[mid] < n) lo = mid + 1;
    else hi = mid;
  }

  const result = [];
  while (lo < FOURTH_POWERS.length && FOURTH_POWERS[lo] <= m) {
    result.push(FOURTH_POWERS[lo++]);
  }
  return result;
}
const url = 'https://www.codewars.com/kata/65eb2c4c274bd91c27b38d32/train/javascript';
module.exports = solution;