const chai = require("chai");
const assert = chai.assert;
const levenshtein = require ('./Levenshtein Distance - 6 kuy')

describe("Tests", () => {
  it("test", () => {
    assert.strictEqual(levenshtein("kitten", "sitting"), 3)
  });
});

