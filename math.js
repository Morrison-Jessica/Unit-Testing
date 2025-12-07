// Add two numbers and returns the sum
function add(a, b) {
    return a + b; 
  }
  
  // Subtract the second number from the first
  function subtract(a, b) {
    return a - b; 
  }
  
  // Multiply two numbers
  function multiply(a, b) {
    return a * b; 
  }
  
  // Divid first number by the second
  function divide(a, b) {
    if (b === 0) {
      // Prevents division by zero, no errors 
      throw new Error("Cannot divide by zero");
    }
    return a / b; 
  }
  
  // Return square root of a number, Math.sqrt()
  function sqrt(num) {
    return Math.sqrt(num); 
  }
  
  // Return larger of two numbers, Math.max()
  function max(a, b) {
    return Math.max(a, b); 
  }
  
  // Export all functions for Jest 
  module.exports = { add, subtract, multiply, divide, sqrt, max };
  