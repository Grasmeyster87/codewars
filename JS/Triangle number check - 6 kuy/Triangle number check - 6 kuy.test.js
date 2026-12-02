describe("Tests", function() {
    it("sample tests", function() {
        doTest(3, true);
        doTest(5, false);
        doTest(8, false);
        doTest(10, true);
        doTest(20, false);
        doTest(0, true);
        doTest(1, true);
        doTest(2, false);
        doTest(946980, false);
        doTest(487578, true);
        doTest(2098176, true);
        doTest(101926, true);
        doTest(149331, true);
    });
    
    const { assert } = require('chai');
    const isTriangleNumber = require('./Triangle number check - 6 kuy');

    function doTest(input, expected) {
        const message = `for n = ${input}\n`;
        const actual = isTriangleNumber(input);
        assert.strictEqual(actual, expected, message);
    }
});