const assert = require('node:assert');

function add(a, b) {
    return a + b;
}

assert.strictEqual(add(5, 3), 8);

console.log("Test passed successfully");

