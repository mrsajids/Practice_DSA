# JavaScript – Closures, Lexical Environment & Garbage Collection

## Topic Summary

1. [Lexical Environment](#1-lexical-environment)
2. [Closure](#2-closure)
3. [Practical Use Cases](#3-practical-use-cases)
4. [Closure with Loops](#4-closure-with-loops)
5. [Advantages & Disadvantages](#5-advantages--disadvantages)
6. [Garbage Collection](#6-garbage-collection)
7. [Memory Leaks](#7-memory-leaks)
8. [Interview Questions](#8-interview-questions)

---

## 1. Lexical Environment

A **Lexical Environment** stores variables and functions and maintains a reference to its outer environment.

**Example:**

```javascript
let name = "John";

function outer() {
  let age = 25;

  function inner() {
    console.log(name);
    console.log(age);
  }

  inner();
}

outer();
```

**Output:**
```text
John
25
```

**Remember:**
- Inner functions can access outer function variables.
- JavaScript searches variables through the Scope Chain.

## 2. Closure

A **Closure** is when a function remembers and accesses variables from its outer scope, even after the outer function finishes execution.

**Example:**

```javascript
function outer() {
  let count = 0;

  return function inner() {
    count++;
    console.log(count);
  };
}

const counter = outer();

counter(); // 1
counter(); // 2
counter(); // 3
```

**Why?** The returned function retains access to the same `count` variable.

### Important: Separate Closures

```javascript
const account1 = outer();
const account2 = outer();

account1(); // 1
account1(); // 2
account2(); // 1
```

- Every `outer()` call creates a new `count`.
- Repeated calls to the stored function update its existing `count`.
- Copying a function reference shares the same closure.

```javascript
const a = outer();
const b = a;

a(); // 1
b(); // 2
```

## 3. Practical Use Cases

### 1. Data Privacy

```javascript
function createAccount() {
  let balance = 1000;

  return {
    deposit(amount) {
      balance += amount;
    },
    getBalance() {
      return balance;
    }
  };
}

const account = createAccount();

account.deposit(500);
console.log(account.getBalance()); // 1500
console.log(account.balance);      // undefined
```

### 2. Counter

```javascript
function createCounter() {
  let count = 0;

  return () => ++count;
}

const increment = createCounter();

console.log(increment()); // 1
console.log(increment()); // 2
```

### 3. Function Factory

```javascript
function multiply(x) {
  return y => x * y;
}

const double = multiply(2);
const triple = multiply(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

### 4. Event Handlers

```javascript
function attachHandler(message) {
  document.getElementById("btn").addEventListener("click", () => {
    console.log(message);
  });
}

attachHandler("Button clicked!");
```

The callback remembers `message`.

## 4. Closure with Loops

### Using var

```javascript
for (var i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

**Output:**
```text
4
4
4
```

**Why?** All callbacks share the same `i` variable.

### Using let

```javascript
for (let i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

**Output:**
```text
1
2
3
```

**Why?** `let` creates a separate binding for each iteration.

### Using Closure with var (IIFE)

```javascript
for (var i = 1; i <= 3; i++) {
  (function(j) {
    setTimeout(() => console.log(j), 1000);
  })(i);
}
```

**Output:**
```text
1
2
3
```

Each IIFE invocation creates its own `j`.

## 5. Advantages & Disadvantages

**Advantages:**
- Data privacy.
- Maintains state.
- Function factories.
- Useful in callbacks and event handlers.

**Disadvantages:**
- Can retain memory unnecessarily.
- Can contribute to memory leaks.
- Nested closures can be difficult to debug.

## 6. Garbage Collection

**Garbage Collection** is JavaScript's automatic process of reclaiming memory occupied by unreachable objects.

### Mark-and-Sweep

1. **Mark:** Identify reachable objects starting from GC roots.
2. **Sweep:** Reclaim memory occupied by unreachable objects.

```text
GC Roots
   |
Object A
   |
Object B

Object C → Unreachable → Can be collected
```

**Remember:** Unreachable objects become eligible for garbage collection. The engine decides when to collect them.

## 7. Memory Leaks

A **Memory Leak** occurs when memory that is no longer needed remains reachable.

**Common Causes:**

1. Unnecessary global variables.
2. Forgotten event listeners.
3. Unnecessary closures retaining references.
4. Unremoved timers.

**Example:**

```javascript
const timer = setInterval(() => {
  console.log("Running");
}, 1000);

// Cleanup
clearInterval(timer);
```

**Prevention:**
- Remove unused event listeners.
- Clear intervals and timers.
- Avoid unnecessary global variables.
- Clean up resources when React components unmount.

## 8. Interview Questions

1. What is a Closure?
2. What is a Lexical Environment?
3. What is the Scope Chain?
4. How do closures work?
5. What are practical use cases of closures?
6. How do closures provide data privacy?
7. Why does `var` produce `4, 4, 4` with `setTimeout`?
8. How can you fix the loop closure problem?
9. What is Garbage Collection?
10. What is Mark-and-Sweep?
11. What is a Memory Leak?

---

## Quick Revision

| Concept | Key Point |
|---|---|
| Lexical Environment | Stores variables and outer references |
| Closure | Remembers outer scope variables(inner fn access outer fn var) |
| IIFE | Immediately Invoked Function Expression |
| Function Factory | Creates customized functions |
| Garbage Collection | Automatic memory management |
| Mark-and-Sweep | Reclaims unreachable memory |
| Memory Leak | Unnecessary reachable memory |

**Next Topic:** JavaScript – Data Types, Type Coercion & Type Conversion.