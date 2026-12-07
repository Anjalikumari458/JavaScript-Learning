// ============================================================
// STEP 2 - Function Expressions with const
// ============================================================

// ---- Part A: Initialization se PEHLE call (error aayega) ----
console.log("--- Part A: call before initialization ---");
try {
  console.log(add(20, 10));          // add abhi TDZ me hai
} catch (e) {
  console.log(`${e.name}: ${e.message}`);   // ReferenceError
}

const add      = function (a, b) { return a + b; };
const subtract = function (a, b) { return a - b; };
const multiply = function (a, b) { return a * b; };
const divide   = function (a, b) { return a / b; };

// ---- Part B: Initialization ke BAAD call (sahi chalega) ----
console.log("\n--- Part B: call after initialization ---");
console.log("Addition:", add(20, 10));
console.log("Subtraction:", subtract(20, 10));
console.log("Multiplication:", multiply(20, 10));
console.log("Division:", divide(20, 10));

// ---- Bonus: agar 'var' hota to error TypeError hota, ReferenceError nahi ----
console.log("\n--- Bonus: var + function expression ---");
try {
  console.log(sub2(5, 3));           // sub2 = undefined at this point
} catch (e) {
  console.log(`${e.name}: ${e.message}`);   // TypeError
}
var sub2 = function (a, b) { return a - b; };

// EXPLANATION:
// const add = function(){}  ->  hoisting 'add' VARIABLE ki hoti hai, function ki nahi.
// const hoist hota hai, lekin initialize NAHI hota -> TDZ me rehta hai.
// TDZ me access karne par ReferenceError aata hai.
