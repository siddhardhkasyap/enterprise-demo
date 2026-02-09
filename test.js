// Simple tests
const app = require('./app.js');

console.log("Running tests...");

// Test 1: Addition
const addResult = app.add(2, 3);
if (addResult === 5) {
    console.log("✓ Addition test passed");
} else {
    console.log("✗ Addition test failed");
    process.exit(1);
}

// Test 2: Subtraction
const subResult = app.subtract(5, 3);
if (subResult === 2) {
    console.log("✓ Subtraction test passed");
} else {
    console.log("✗ Subtraction test failed");
    process.exit(1);
}

console.log("All tests passed!");
