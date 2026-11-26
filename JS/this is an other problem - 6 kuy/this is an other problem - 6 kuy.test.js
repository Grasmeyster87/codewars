const assert = require('chai').assert
const NamedOne = require('./this is an other problem - 6 kuy.js')

describe('Testing...', function(){
  
  let n
  
  beforeEach(function(){
    n=new NamedOne('John', 'Doe'); 
  })

  it('1. create a NamedOne', function(){
    assert.strictEqual( n.firstName, "John", "Wrong first name");
    assert.strictEqual( n.lastName, "Doe", "Wrong last name");
    assert.strictEqual( n.fullName, "John Doe", "Wrong full name");
  })
  
  it('2. change firstName', function(){
    n.firstName = "Jane";
    assert.strictEqual( n.firstName, "Jane", "Wrong first name");
    assert.strictEqual( n.fullName, "Jane Doe", "Wrong full name");
  })

  it('3. change lastName', function(){
    n.firstName = "Jane";
    n.lastName = "Smith"; // -> n.name = "Jane Smith"
    assert.strictEqual( n.lastName, "Smith", "Wrong last name");
    assert.strictEqual( n.fullName, "Jane Smith", "Wrong full name");
  })

  it('4. change fullName', function(){
    n.fullName = "Juan Herrero";
    assert.strictEqual( n.fullName, "Juan Herrero", "Wrong full name");
    assert.strictEqual( n.lastName, "Herrero", "Wrong last name");
    assert.strictEqual( n.firstName, "Juan", "Wrong first name");
  })
})