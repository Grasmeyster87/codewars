    const { assert } = require('chai');
    const averageString = require('./String average - 6 kuy');

describe("Basic Tests", function(){
    it ("Find Average", function(){
        assert.strictEqual(averageString("zero nine five two"), "four");
        assert.strictEqual(averageString("four six two three"), "three");
        assert.strictEqual(averageString("one two three four five"), "three");
        assert.strictEqual(averageString("five four"), "four");
        assert.strictEqual(averageString("zero zero zero zero zero"), "zero");
        assert.strictEqual(averageString("one one eight one"), "two");
        assert.strictEqual(averageString(""), "n/a");
    });
});