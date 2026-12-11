# JavaScript – var, let, const & Hoisting

## Topic Summary

Click a topic to jump to its explanation.

1. [Difference between var, let and const](#1-difference-between-var-let-and-const)
2. [What is Hoisting?](#2-what-is-hoisting)
3. [Hoisting with let and const](#3-hoisting-with-let-and-const)
4. [Function Hoisting vs Variable Hoisting](#4-function-hoisting-vs-variable-hoisting)
5. [Interview Key Points](#5-interview-key-points)

---

## 1. Difference between var, let and const

| Feature | var | let | const |
|---|---|---|---|
| Scope | Function | Block | Block |
| Redeclaration | Yes | No | No |
| Reassignment | Yes | Yes | No |
| Hoisting | Yes | Yes | Yes |
| Initial value | undefined | Uninitialized | Uninitialized |
| TDZ | No | Yes | Yes |

### var – Function Scoped

```javascript
function test() {
  if (true) {
    var x = 10;
  }

  console.log(x); // 10
}

test();
```

**Explanation:** `var` is function-scoped, so it can be accessed anywhere inside its containing function.

### let – Block Scoped

```javascript
if (true) {
  let x = 10;
}

console.log(x); // ReferenceError
```

**Explanation:** `let` is block-scoped, so it cannot be accessed outside the block where it is declared.

### const – Block Scoped and Cannot Be Reassigned

```javascript
const age = 25;

age = 30; // TypeError
```

**Explanation:** A `const` variable cannot be reassigned after initialization.

**Important:** Objects declared with `const` can still be modified.

```javascript
const user = { name: "John" };

user.name = "Sam"; // Allowed

user = {}; // Not allowed
```

---

## 2. What is Hoisting?

Hoisting is JavaScript's behavior of processing declarations before executing code.

### Example

```javascript
console.log(a);

var a = 10;
```

**Output:**

```javascript
undefined
```

**Why?**

JavaScript behaves conceptually like this:

```javascript
var a;

console.log(a);

a = 10;
```

The variable declaration is processed before execution, but its assignment remains at its original position.

---

## 3. Hoisting with let and const

### Hoisting with let

```javascript
console.log(a);

let a = 10;
```

**Output:**

```javascript
ReferenceError
```

**Why?**

`let` is hoisted, but remains uninitialized until its declaration is evaluated.

This period is called the **Temporal Dead Zone (TDZ)**.

### Hoisting with const

```javascript
console.log(a);

const a = 10;
```

**Output:**

```javascript
ReferenceError
```

**Why?**

Same TDZ concept as `let`. A `const` variable cannot be accessed before initialization.

### What is TDZ (Temporal Dead Zone)?

TDZ is the period between entering a scope and initializing a `let` or `const` variable.

During this period, accessing the variable results in a `ReferenceError`.

---

## 4. Function Hoisting vs Variable Hoisting

### Function Declaration

```javascript
sayHello();

function sayHello() {
  console.log("Hello");
}
```

**Output:**

```javascript
Hello
```

**Explanation:**

Function declarations are hoisted with their function definitions, so they can be called before their declaration.

### Function Expression

```javascript
sayHello();

var sayHello = function () {
  console.log("Hello");
};
```

**Output:**

```javascript
TypeError
```

**Why?**

The variable `sayHello` is hoisted and initialized with `undefined`.

When JavaScript tries to call it before assignment, it produces a `TypeError`.

---

## 5. Interview Key Points

| Concept | Remember |
|---|---|
| var | Function scoped |
| let | Block scoped |
| const | Block scoped, cannot be reassigned |
| Hoisting | Declarations are processed before execution |
| TDZ | Accessing let/const before initialization causes ReferenceError |
| Function Declaration | Can be called before declaration |
| Function Expression | Depends on variable declaration and initialization |

### Important Interview Questions

1. What is the difference between `var`, `let`, and `const`?
2. What is hoisting in JavaScript?
3. Are `let` and `const` hoisted?
4. What is Temporal Dead Zone (TDZ)?
5. What is the difference between function declaration and function expression?
6. Why does `var` return undefined but `let` gives ReferenceError before initialization?
7. Can we modify an object declared with `const`?

---

## Quick Revision

- `var` → Function scope.
- `let` → Block scope.
- `const` → Block scope + no reassignment.
- Hoisting → Declarations processed before execution.
- TDZ → Accessing `let` and `const` before initialization causes ReferenceError.
- Function declaration → Can be called before declaration.
- Function expression → Cannot be called before initialization.

---

**Next Topic:** Execution Context, Call Stack & Scope Chain.