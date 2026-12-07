// ============================================================
// STEP 5 - Final Smart Calculator
// ============================================================
const calculatorName = "Smart Calculator";   // const -> name
let firstNumber  = 20;                       // let   -> inputs
let secondNumber = 10;

// Req 6: addition function declaration se PEHLE call (hoisting)
var additionResult = add(firstNumber, secondNumber);   // var -> result

// Req 2: function expressions with const
const subtract = function (a, b) { return a - b; };
const multiply = function (a, b) { return a * b; };
const divide = function (a, b) {
  if (b === 0) return "Error: Division by zero is not allowed";   // Req 9
  return a / b;
};

// Req 7: expressions ko initialization ke BAAD call
const subtractionResult   = subtract(firstNumber, secondNumber);
const multiplicationResult = multiply(firstNumber, secondNumber);
const divisionResult      = divide(firstNumber, secondNumber);

// Req 8: labeled output
console.log("Calculator:", calculatorName);
console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);
console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);

// Division by zero test
console.log("\n--- Division by zero test ---");
console.log("20 / 0 =", divide(20, 0));

// Req 1: ek function declaration (addition) - file ke end me, hoisted
function add(a, b) {
  return a + b;
}
