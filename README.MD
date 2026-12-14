# JavaScript Call Stack & Execution Trace

## Task 1: Trace the Stack and Output Order
**Call Stack Trace:**
1. `greet()` is called and pushed onto the call stack.
2. Inside `greet()`, `console.log('Hi')` is executed and popped.
3. `sayBye()` is called and pushed onto the call stack (above `greet`).
4. Inside `sayBye()`, `console.log('Bye')` is executed and popped.
5. `sayBye()` finishes and is popped off the stack.
6. `greet()` finishes and is popped off the stack.
7. `console.log('Done')` is pushed onto the stack, executed, and popped.

**Output:**
```text
Hi
Bye
Done
```

---

## Task 2: Trace the Stack and Output Order
**Call Stack & Event Loop Trace:**
1. All three `setTimeout` calls are executed synchronously line-by-line and scheduled with the Web APIs environment timer.
2. The timers count down concurrently in the background.
3. After 1000ms, the callback for `'Two'` is sent to the Task Queue and picked up by the Event Loop once the stack is clear.
4. After 2000ms, the callback for `'Three'` is processed.
5. After 3000ms, the callback for `'One'` is processed.

**Output:**
```text
Two
Three
One
```

---

## Task 3: Trace the Stack and Output Order
**Explanation & Call Stack Trace:**
* The loop uses `var`, which creates a single function-scoped (or global) variable `i` shared across all iterations.
* By the time the synchronous loop finishes running, the value of `i` has reached `4`.
* When each delayed callback runs (at 1000ms, 2000ms, and 3000ms), it accesses the shared variable `i` via closure, which now evaluates to `4`.
* *Note: Changing `var i` to `let i` creates a block-scoped variable per iteration, printing `1`, `2`, `3`.*

**Output:**
```text
4
4
4
```

---

## Task 4: Counter Output and Behavior Explanation
**Output:**
```text
1
2
1
```

**Why `counter1` and `counter2` behave differently:**
* Each invocation of `makeCounter()` creates a new execution context and a brand-new Lexical Environment with its own independent `count` variable.
* `counter1` holds a closure referencing the `count` variable inside the first environment.
* `counter2` holds a closure referencing a completely separate `count` variable inside a second environment.
* Calling `counter1()` increments and logs its own local `count` (`1`, then `2`), while `counter2()` operates on its own fresh `count` variable starting at `0` (incrementing to `1`).

---

## Task 5: Output Order for `logLater`
**Explanation & Output Order:**
1. `logLater(1)`, `logLater(2)`, and `logLater(3)` are called synchronously one after another.
2. Function parameters in JavaScript are block/function-scoped per call, so each invocation captures its own unique `id` value via closure (`1`, `2`, and `3`).
3. All three `setTimeout` timers are scheduled almost simultaneously for a 1000ms delay.
4. After ~1000ms, all three callbacks enter the Task Queue in the order they were scheduled and execute sequentially.

**Output:**
```text
ID is 1
ID is 2
ID is 3
```
v