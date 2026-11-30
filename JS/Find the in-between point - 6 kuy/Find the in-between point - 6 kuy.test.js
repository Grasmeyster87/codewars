const {assert} = require("chai");
const middle_point = require("./Find the in-between point - 6 kuy");

describe("Find the in-between point", function(){
  it("Example Tests", function(){
    assert.strictEqual( middle_point( 1,2,3, 4,5,6, 7,8,9 ), 2 );
    assert.strictEqual( middle_point( 0,2,0, 6,-2,8, 3,0,4 ), 3 );
    assert.strictEqual( middle_point( 0.25, 0.50, 0.75,  3.25, -0.50, -0.25,  1.00, 0.25, 0.50 ), 3 );
    assert.strictEqual( middle_point( 1,0,4, 5,0,6, -7,0,0 ), 1 );
    assert.strictEqual( middle_point( -1,0,2, -2,4,-1, -3,8,-4 ), 2 );
  });
});