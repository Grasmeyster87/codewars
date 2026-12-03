const { assert } = require('chai');
const maxBall = require('./Ball Upwards - 6 kuy');

describe('maxBall', function () {
    it('Basic tests', function () {
        assert.strictEqual(maxBall(37), 10);
        assert.strictEqual(maxBall(45), 13);
        assert.strictEqual(maxBall(99), 28);
        assert.strictEqual(maxBall(85), 24);
    });
});
