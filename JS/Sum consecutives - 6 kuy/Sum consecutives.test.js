const assert = require('assert');
const sumConsecutives = require('./Sum consecutives');

describe("Sum of Consecutives",function() {
it("Basic tests",function() {    
    assert.deepStrictEqual(sumConsecutives([1,4,4,4,0,4,3,3,1]),[1,12,0,4,6,1], "on list [1,4,4,0,4,3,3,1] you get ")
    assert.deepStrictEqual(sumConsecutives([1,1,7,7,3]),[2,14,3], "on list [1,1,7,7,3] you get ")
    assert.deepStrictEqual(sumConsecutives([-5,-5,7,7,12,0]),[-10,14,12,0], "on list [-5,-5,7,7,12,0] you get ")
    assert.deepStrictEqual(sumConsecutives([3,3,3,3,1]),[12, 1], "on list [3,3,3,3,1] you get " )
})})