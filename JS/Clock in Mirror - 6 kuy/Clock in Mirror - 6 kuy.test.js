const { assert } = require('chai');
const WhatIsTheTime = require('./Clock in Mirror - 6 kuy');

describe('Test', function () {
    it('Basic Test', function () {
        assert.strictEqual(WhatIsTheTime('06:35'), '05:25');
        assert.strictEqual(WhatIsTheTime('11:59'), '12:01');
        assert.strictEqual(WhatIsTheTime('12:02'), '11:58');
        assert.strictEqual(WhatIsTheTime('04:00'), '08:00');
        assert.strictEqual(WhatIsTheTime('06:00'), '06:00');
        assert.strictEqual(WhatIsTheTime('12:00'), '12:00');
    });
});
