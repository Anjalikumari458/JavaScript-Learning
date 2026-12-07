// ============================================================
// STEP 3 - var vs let vs const
// ============================================================
const add      = function (a, b) { return a + b; };
const subtract = function (a, b) { return a - b; };
const multiply = function (a, b) { return a * b; };

var   result1 = add(10, 20);
let   result2 = subtract(20, 10);
const result3 = multiply(10, 20);

// 1. Print
console.log("result1 (var):  ", result1);
console.log("result2 (let):  ", result2);
console.log("result3 (const):", result3);

// 2. Redeclare - SyntaxError parse time par aata hai (poori file fail ho jaati),
//    isliye hum code ko string me daal ke new Function() se test karte hain.
function tryCode(label, code) {
  try {
    new Function(code)();
    console.log(`  ${label}: ALLOWED`);
  } catch (e) {
    console.log(`  ${label}: ERROR -> ${e.name}: ${e.message}`);
  }
}

console.log("\n--- Redeclare in same scope ---");
tryCode("var   redeclare", "var a = 1; var a = 2;");
tryCode("let   redeclare", "let a = 1; let a = 2;");
tryCode("const redeclare", "const a = 1; const a = 2;");

// 3. Reassign
console.log("\n--- Reassign ---");
try { result1 = 999; console.log("  var   reassign: ALLOWED ->", result1); }
catch (e) { console.log("  var   reassign: ERROR ->", e.message); }

try { result2 = 999; console.log("  let   reassign: ALLOWED ->", result2); }
catch (e) { console.log("  let   reassign: ERROR ->", e.message); }

try { result3 = 999; console.log("  const reassign: ALLOWED ->", result3); }
catch (e) { console.log(`  const reassign: ERROR -> ${e.name}: ${e.message}`); }

// 4. Access before initialization
console.log("\n--- Access before initialization ---");
tryCode("var   before init", "console.log('   value:', v); var v = 1;");
tryCode("let   before init", "console.log(l); let l = 1;");
tryCode("const before init", "console.log(c); const c = 1;");

// 5. Comparison table
console.log("\n--- Comparison table ---");
console.table([
  { keyword: "var",   redeclare: "Yes", reassign: "Yes", accessBeforeInit: "Yes (undefined)",        hoisted: "Yes, initialized as undefined", scope: "Function" },
  { keyword: "let",   redeclare: "No",  reassign: "Yes", accessBeforeInit: "No (ReferenceError)",    hoisted: "Yes, but in TDZ",               scope: "Block" },
  { keyword: "const", redeclare: "No",  reassign: "No",  accessBeforeInit: "No (ReferenceError)",    hoisted: "Yes, but in TDZ",               scope: "Block" },
]);
