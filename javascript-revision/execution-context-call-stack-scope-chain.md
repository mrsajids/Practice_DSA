# JavaScript – Execution Context, Call Stack & Scope Chain

## Topic Summary

Click a topic to jump to its explanation.

1. [What is Execution Context?](#1-what-is-execution-context)
2. [Types of Execution Context](#2-types-of-execution-context)
3. [Phases of Execution Context](#3-phases-of-execution-context)
4. [What is Call Stack?](#4-what-is-call-stack)
5. [What is Scope?](#5-what-is-scope)
6. [What is Scope Chain?](#6-what-is-scope-chain)
7. [Lexical Scope](#7-lexical-scope)
8. [Interview Key Points](#8-interview-key-points)
9. [Doubt](#9-Doubt)

---

## 1. What is Execution Context?

An **Execution Context** is an environment where JavaScript code is evaluated and executed.

In simple words, it manages:
- Variables
- Functions
- Scope
- The value of `this`
- Code execution

### Example

```javascript
var name = "John";

function greet() {
  var message = "Hello";
  console.log(message);
}

greet();
```

**Explanation:**

JavaScript creates execution contexts to execute the code.

1. Global Execution Context is created.
2. The `greet()` function is called.
3. A new Function Execution Context is created.
4. Function code executes.
5. Function execution context is removed after completion.

---

## 2. Types of Execution Context

JavaScript has three commonly described types of execution context.

### 1. Global Execution Context (GEC)

- Created when JavaScript starts executing a script.
- There is one global execution context per script execution environment.
- Creates the global environment.
- In a browser's classic script, the global `this` refers to `window`.

```javascript
var a = 10;

function test() {
  console.log("Hello");
}
```

### 2. Function Execution Context (FEC)

- Created whenever a function is called.
- Each function call gets its own execution context.
- Contains its local variables and parameters.

```javascript
function test() {
  var x = 10;
  console.log(x);
}

test();
test();
```

Each call creates a new function execution context.

### 3. Eval Execution Context

- Created when code is executed using `eval()`.
- It has special scoping behavior depending on how `eval()` is invoked.
- Generally, avoid using `eval()` in application code.

---

## 3. Phases of Execution Context

Every execution context has two important phases.

### 1. Creation Phase

During this phase, JavaScript prepares the execution environment.

It:
- Creates variable bindings.
- Processes function declarations.
- Sets up lexical environments.
- Determines the `this` binding.

Example:

```javascript
console.log(a);

var a = 10;

function greet() {
  console.log("Hello");
}
```

During the creation phase:
- `a` is initialized with `undefined`.
- `greet` is available as a function.

### 2. Execution Phase

During this phase, JavaScript executes code line by line.

Example:

```javascript
var a = 10;

function greet() {
  console.log("Hello");
}

greet();
```

Execution:
1. `a` gets the value `10`.
2. `greet()` is called.
3. Function body executes.
4. `"Hello"` is printed.

---

## 4. What is Call Stack?

The **Call Stack** is a JavaScript mechanism that keeps track of function execution.

It follows the **LIFO (Last In, First Out)** principle.

The last function added to the stack is the first one removed.

### Example

```javascript
function first() {
  console.log("First");

  second();
}

function second() {
  console.log("Second");

  third();
}

function third() {
  console.log("Third");
}

first();
```

**Output:**

```text
First
Second
Third
```

### How Call Stack Works

1. Global execution context is created.
2. `first()` is pushed onto the stack.
3. `second()` is pushed onto the stack.
4. `third()` is pushed onto the stack.
5. `third()` completes and is removed.
6. `second()` completes and is removed.
7. `first()` completes and is removed.

### Call Stack Visualization

```text
       |          |
       |  third() |  ← Top
       |----------|
       | second() |
       |----------|
       | first()  |
       |----------|
       |  Global  |
       |__________|
```

### What is Stack Overflow?

Stack Overflow occurs when too many function calls are added to the call stack, usually because of infinite recursion.

```javascript
function test() {
  test();
}

test();
```

**Output:**

```text
RangeError: Maximum call stack size exceeded
```

---

## 5. What is Scope?

Scope determines where variables and functions can be accessed in JavaScript.

### Types of Scope

#### 1. Global Scope

Variables declared outside functions and blocks can generally be accessed throughout their accessible script environment.

```javascript
var name = "John";

function greet() {
  console.log(name);
}

greet(); // John
```

#### 2. Function Scope

Variables declared with `var` inside a function are accessible throughout that function.

```javascript
function test() {
  var age = 25;

  console.log(age); // 25
}

test();

console.log(age); // ReferenceError
```

#### 3. Block Scope

Variables declared using `let` and `const` inside a block are accessible only within that block.

```javascript
if (true) {
  let x = 10;
  const y = 20;

  console.log(x, y); // 10 20
}

console.log(x); // ReferenceError
```

---

## 6. What is Scope Chain?

The **Scope Chain** is the mechanism JavaScript uses to find variables.

When JavaScript cannot find a variable in the current scope, it searches in the outer scope.

It continues searching until it finds the variable or reaches the global scope.

### Example

```javascript
var a = 10;

function outer() {
  var b = 20;

  function inner() {
    var c = 30;

    console.log(a);
    console.log(b);
    console.log(c);
  }

  inner();
}

outer();
```

**Output:**

```text
10
20
30
```

**Explanation:**

- `c` is found in the inner function scope.
- `b` is found in the outer function scope.
- `a` is found in the global scope.

### Scope Chain Visualization

```text
Inner Function Scope
        |
        v
Outer Function Scope
        |
        v
Global Scope
```

JavaScript searches from the current scope outward.

---

## 7. Lexical Scope

Lexical scope means that variable accessibility is determined by where functions and blocks are written in the source code.

### Example

```javascript
function outer() {
  var name = "John";

  function inner() {
    console.log(name);
  }

  inner();
}

outer();
```

**Output:**

```text
John
```

**Explanation:**

The `inner()` function can access the `name` variable because it is defined inside the `outer()` function.

### Important: Lexical Scope and Scope Chain

- Lexical scope determines where a function can access variables based on its definition location.
- Scope chain is how JavaScript searches for those variables.

---

## 8. Interview Key Points

| Concept | Remember |
|---|---|
| Execution Context | Environment where JavaScript code executes |
| GEC | Global Execution Context |
| FEC | Function Execution Context |
| Creation Phase | Sets up variable and function bindings |
| Execution Phase | Executes code |
| Call Stack | Tracks function execution |
| LIFO | Last In, First Out |
| Stack Overflow | Call stack exceeds its limit |
| Scope | Determines variable accessibility |
| Scope Chain | Searches variables in outer scopes |
| Lexical Scope | Scope determined by code's definition location |

### Important Interview Questions

1. What is Execution Context in JavaScript?
2. What are the different types of Execution Context?
3. What happens during the creation and execution phases?
4. What is the Call Stack?
5. What is LIFO?
6. What is Stack Overflow?
7. What is the difference between Global Scope, Function Scope and Block Scope?
8. What is Scope Chain?
9. What is Lexical Scope?
10. What happens when JavaScript cannot find a variable in the current scope?

---

## Quick Revision

- Execution Context → Environment where code executes.
- GEC → Created for global script execution.
- FEC → Created whenever a function is called.
- Creation Phase → Prepares the execution environment.
- Execution Phase → Executes statements.
- Call Stack → Manages function execution.
- LIFO → Last In, First Out.
- Scope → Determines variable accessibility.
- Scope Chain → Searches variables from inner to outer scope.
- Lexical Scope → Determined by where code is written.

---
## 9. Doubt
**Q: If JavaScript executes code line by line, why doesn't it give an error when we call a function before declaring it?**

**Ans:** Because of **Hoisting**. JavaScript moves function declarations into memory during the creation phase before executing the code. Therefore, we can call a function before its declaration.

**Q: Does hoisting work with arrow functions?**

**Ans:** No, we cannot call arrow functions before initialization because they are stored in `let` or `const` variables, which remain in the Temporal Dead Zone (TDZ).

**Next Topic:** JavaScript Closures, Lexical Environment & Garbage Collection.