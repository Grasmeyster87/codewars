const chai = require("chai");
const assert = chai.assert;
chai.config.truncateThreshold = 0;
const solution = require('./Find numbers with 3 divisors - 6 kuy')

describe("Fixed Tests", function() {
  it("Basic Test Cases", function() {
    assert.deepEqual(solution(2n, 100n), [16n, 81n]);
    assert.deepEqual(solution(10000n, 100000n), [14641n, 28561n, 83521n]);
  });
  it("Edge Cases", function() {
    assert.deepEqual(solution(624n, 625n), [625n]);
    assert.deepEqual(solution(625n, 626n), [625n]);
    assert.deepEqual(solution(734n, 735n), []);
  });
});