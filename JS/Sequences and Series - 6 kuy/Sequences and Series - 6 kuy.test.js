const chai = require("chai");
const assert = chai.assert;
chai.config.truncateThreshold = 0;
const getScore = require ('./Sequences and Series - 6 kuy')

describe("Example Test", () => {
  it("Test", () => {
    assert.strictEqual(getScore(1), 50);
    assert.strictEqual(getScore(2), 150);
    assert.strictEqual(getScore(3), 300);
    assert.strictEqual(getScore(4), 500);
    assert.strictEqual(getScore(5), 750);
  });
});