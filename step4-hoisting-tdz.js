// ============================================================
// STEP 4 - Hoisting & Temporal Dead Zone
// ============================================================
// Har experiment alag chalta hai taaki ek error doosre ko na roke.

function experiment(label, fn) {
  console.log(`\n${label}`);
  try { fn(); }
  catch (e) { console.log(`  -> ${e.name}: ${e.message}`); }
}

// PREDICTIONS:
// A (var)   -> undefined
// B (let)   -> ReferenceError
// C (const) -> ReferenceError

experiment("Experiment A - var", function () {
  console.log(x);          // undefined
  var x = 100;
});

experiment("Experiment B - let", function () {
  console.log(y);          // ReferenceError (TDZ)
  let y = 200;
});

experiment("Experiment C - const", function () {
  console.log(z);          // ReferenceError (TDZ)
  const z = 300;
});

// Bonus: typeof bhi TDZ me safe nahi hai
experiment("Bonus - typeof in TDZ", function () {
  console.log(typeof notDeclaredAtAll);   // 'undefined' (safe, variable exist hi nahi karta)
  console.log(typeof q);                  // ReferenceError
  let q = 1;
});

// Bonus: var kaise "dikhta" hai hoisting ke baad
//   var x = 100;   JS ise aise samajhta hai:
//   var x;         // top par, value = undefined
//   console.log(x);
//   x = 100;       // assignment apni jagah par
