# Step 6 - Concept Check (Answers)

1. **Function Declaration vs Function Expression**
   Declaration: `function add(a,b){...}` - statement hai, naam ke saath, poori hoist hoti hai.
   Expression: `const add = function(a,b){...}` - function ek *value* hai jo variable me store hoti hai; sirf variable hoist hota hai.

2. **Declaration pehle kyun call ho sakti hai?**
   Creation phase me JS declaration ka naam + body memory me daal deta hai, code run hone se pehle.

3. **Kya Function Expressions hoisted hain?**
   Function nahi, sirf variable. `var` -> undefined ke saath hoist (call par TypeError). `let/const` -> TDZ me hoist (access par ReferenceError).

4. **var / let / const hoisting**
   var: hoist + `undefined` se initialize. let/const: hoist, lekin initialize nahi (TDZ).

5. **Temporal Dead Zone**
   Scope start se declaration line tak ka time jisme let/const exist karte hain par access nahi kar sakte.

6. **var undefined, let/const error - kyun?**
   var creation phase me `undefined` se initialize ho jaata hai. let/const initialize declaration line par hote hain, usse pehle access = error. Yeh design bugs pakadne ke liye hai.

7. **ReferenceError vs TypeError**
   ReferenceError: variable access nahi ho sakta / exist nahi karta / TDZ.
   TypeError: variable mila, par value par galat operation (jaise undefined ko function ki tarah call karna, const reassign karna).
