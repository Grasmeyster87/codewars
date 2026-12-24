const { assert, config } = require('chai');
config.truncateThreshold = 0;
const degree = require('./What’s the degree - 5 kuy');

describe("Tests", () => {
  it("test", () => {
assert.strictEqual(degree(x => 42), 0);
assert.strictEqual(degree(x => x), 1);
assert.strictEqual(degree(x => x * x), 2);
assert.strictEqual(degree(x => x * x * x), 3);
assert.strictEqual(degree(x => x * x * x * x), 4);
assert.strictEqual(degree(x => x * x * x * x * x), 5);
assert.strictEqual(degree(x => 5 + 3*x + 2*x*x), 2);
assert.strictEqual(degree(x => Math.pow(x, 7)), 7);
assert.strictEqual(degree(x => Math.pow(x, 11)), 11);

  });
});
