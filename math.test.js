// Import all functions from math.js 
const { add, subtract, multiply, divide, sqrt, max } = require("./math.js");

// Group tests with one description label
describe("Math Module Tests", () => {

  // Test addition 
  test("adds two numbers", () => {
    expect(add(3, 4)).toBe(7); // 3 + 4 = 7
  });

  // Test subtraction 
  test("subtracts two numbers", () => {
    expect(subtract(10, 3)).toBe(7); // 10 - 3 = 7
  });

  // Test multiplication 
  test("multiplies two numbers", () => {
    expect(multiply(5, 2)).toBe(10); // 5 * 2 = 10
  });

  // Test division 
  test("divides two numbers", () => {
    expect(divide(20, 4)).toBe(5); // 20 / 4 = 5
  });

  // Test divide-by-zero error
  test("throws error when dividing by zero", () => {
    expect(() => divide(5, 0)).toThrow("Cannot divide by zero"); 
    // should throw an error if b === 0
  });

  // Test square root, Math.sqrt()
  test("square root of a number", () => {
    expect(sqrt(16)).toBe(4); // sqrt(16) = 4
  });

  // Test max, Math.max()
  test("max of two numbers", () => {
    expect(max(3, 9)).toBe(9); // 9 is the bigger number
  });
});

// Results 
// Tests: 7 passed, 7 total