const strictEqual = require('chai').assert.strictEqual;
const sumNestedNumbers = require('./Sum of nested numbers - 6 kuy');

describe("Tests", () => {
  it("sample tests", () => {
	strictEqual(sumNestedNumbers([1, [2], 3, [4, [5]]]), 149);
  });
});