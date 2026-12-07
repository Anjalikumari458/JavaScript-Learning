// ============================================================
// STEP 1 - Function Declarations (calls BEFORE declarations)
// ============================================================
// PREDICTION: Sab calls kaam karenge, kyunki function declarations
// poori tarah hoist hoti hain (name + body dono).

const addResult      = add(20, 10);
const subtractResult = subtract(20, 10);
const multiplyResult = multiply(20, 10);
const divideResult   = divide(20, 10);

console.log("Addition:", addResult);
console.log("Subtraction:", subtractResult);
console.log("Multiplication:", multiplyResult);
console.log("Division:", divideResult);

// ---- Declarations neeche likhi hain, phir bhi upar kaam kiya ----
function add(a, b)      { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b)   { return a / b; }

// EXPLANATION:
// Code run hone se pehle JS ek "creation phase" chalata hai.
// Usme function declarations ka NAAM aur POORI BODY memory me store ho jaati hai.
// Isliye function declarations FULLY hoisted hoti hain - kahin se bhi call kar sakte ho.
