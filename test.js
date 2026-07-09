// Array of temperatures in Celsius
const celsius = [0, 10, 20, 30, 40, 100];

// Expected output
const expected = [32, 50, 68, 86, 104, 212];

// Convert Celsius to Fahrenheit
const result = celsius.map(temp => (temp * 9 / 5) + 32);

// Test
console.assert(
    JSON.stringify(result) === JSON.stringify(expected),
    "Test Failed!"
);

console.log("All tests passed!");