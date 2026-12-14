# JavaScript – Functions: Important Interview Revision

**Interview Revision · Topic 6**

## Table of Contents

1. [Function Declaration vs Function Expression](#1-function-declaration-vs-function-expression)
2. [Arrow Functions](#2-arrow-functions)
3. [Regular Function vs Arrow Function](#3-regular-function-vs-arrow-function)
4. [Default Parameters](#4-default-parameters)
5. [Rest vs Spread Operator](#5-rest-vs-spread-operator)
6. [Callback Functions](#6-callback-functions)
7. [Higher-Order Functions](#7-higher-order-functions)
8. [IIFE](#8-iife-immediately-invoked-function-expression)
9. [Important Interview Questions](#9-important-interview-questions)

---

\<a id="function-declaration">\</a>

## 1. Function Declaration vs Function Expression

### Function Declaration

```javascript
function greet() {
  console.log("Hello");
}

greet();
```

- Fully hoisted.
- Can be called before its declaration.

### Function Expression

```javascript
const greet = function () {
  console.log("Hello");
};

greet();
```

- Assigned to a variable.
- Cannot be accessed before initialization when declared with `let` or `const`.

**Interview point:** Function declarations are fully hoisted, whereas function expressions follow the variable's hoisting rules.

[⬆ Back to Table of Contents](#table-of-contents)

---

\<a id="arrow-functions">\</a>

## 2. Arrow Functions

Arrow functions provide shorter syntax.

```javascript
const add = (a, b) => a + b;

console.log(add(10, 20)); // 30
```

### Returning an object

```javascript
const getUser = () => ({
  name: "John",
  age: 25
});
```

**Important points:**

- No own `this`.
- No own `arguments`.
- Cannot be used as constructors with `new`.
- No own `prototype`.

[⬆ Back to Table of Contents](#table-of-contents)

---

\<a id="regular-vs-arrow">\</a>

## 3. Regular Function vs Arrow Function

| Feature         | Regular Function | Arrow Function |
| --------------- | ---------------- | -------------- |
| Own `this`      | Yes              | No             |
| Own `arguments` | Yes              | No             |
| Constructor     | Yes\*            | No             |
| Own prototype   | Yes\*            | No             |
| Syntax          | Longer           | Shorter        |

*For normal constructible regular functions.*

### Understanding `this`

Regular function:

```javascript
const user = {
  name: "John",

  greet() {
    console.log(this.name);
  }
};

user.greet(); // John
```

Arrow function:

```javascript
const user = {
  name: "John",

  greet: () => {
    console.log(this.name);
  }
};

user.greet(); // Usually undefined
```

**Interview point:**

- Regular functions get `this` based on how they are called.
- Arrow functions inherit `this` from their surrounding lexical scope.

[⬆ Back to Table of Contents](#table-of-contents)

---

\<a id="default-parameters">\</a>

## 4. Default Parameters

Default parameters provide fallback values when arguments are missing or `undefined`.

```javascript
function greet(name = "Guest") {
  console.log(name);
}

greet();        // Guest
greet("John");  // John
greet(null);    // null
greet(undefined); // Guest
```

**Remember:** `null` does not trigger the default value.

[⬆ Back to Table of Contents](#table-of-contents)

---

\<a id="rest-vs-spread">\</a>

## 5. Rest vs Spread Operator

Both use `...`, but their purposes are different.

### Rest – Collects values

```javascript
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(10, 20, 30)); // 60
```

### Spread – Expands values

```javascript
const numbers = [10, 20, 30];

console.log(...numbers); // 10 20 30
```

| Rest                                | Spread                              |
| ----------------------------------- | ----------------------------------- |
| Collects values                     | Expands values                      |
| Creates an array in rest parameters | Expands an iterable                 |
| Used in parameters                  | Used in function calls and literals |

**Remember: Rest = Collect, Spread = Expand.**

[⬆ Back to Table of Contents](#table-of-contents)

---

\<a id="callback-functions">\</a>

## 6. Callback Functions

A callback is a function passed as an argument to another function and invoked by it.

```javascript
function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

function sayBye() {
  console.log("Goodbye");
}

greet("John", sayBye);
```

Output:

```text
Hello John
Goodbye
```

### Real-world example

```javascript
setTimeout(() => {
  console.log("Executed after 1 second");
}, 1000);
```

**Common examples:**

- `setTimeout()`
- `map()`
- `filter()`
- Event handlers
- React event handlers

[⬆ Back to Table of Contents](#table-of-contents)

---

\<a id="higher-order-functions">\</a>

## 7. Higher-Order Functions

A higher-order function is a function that:

1. Accepts another function as an argument.
2. Returns another function.

### Accepting a function

```javascript
function calculate(a, b, operation) {
  return operation(a, b);
}

const add = (a, b) => a + b;

console.log(calculate(10, 20, add)); // 30
```

### Returning a function

```javascript
function multiplyBy(x) {
  return function (y) {
    return x * y;
  };
}

const double = multiplyBy(2);

console.log(double(5)); // 10
```

**Common higher-order functions:**

- `map()`
- `filter()`
- `reduce()`
- `forEach()`
- `sort()`

[⬆ Back to Table of Contents](#table-of-contents)

---

\<a id="iife">\</a>

## 8. IIFE (Immediately Invoked Function Expression)

A function that executes immediately after being created.

```javascript
(function () {
  console.log("Executed immediately");
})();
```

### Arrow function IIFE

```javascript
(() => {
  console.log("Arrow IIFE");
})();
```

### Why use IIFE?

- Create private scope.
- Avoid global variable pollution.
- Encapsulate code.

**Remember:** IIFEs were commonly used before JavaScript modules became widely adopted.

[⬆ Back to Table of Contents](#table-of-contents)

---

\<a id="interview-questions">\</a>

## 9. Important Interview Questions

**Q1. Difference between function declaration and function expression?**

Function declarations are fully hoisted, while function expressions follow their variable's initialization rules.

**Q2. Why can't arrow functions be constructors?**

They don't have constructor behavior and cannot be invoked using `new`.

**Q3. What is lexical `this`?**

Arrow functions inherit `this` from their surrounding scope.

**Q4. What is a callback function?**

A function passed as an argument to another function and invoked by it.

**Q5. What is a higher-order function?**

A function that accepts another function or returns a function.

**Q6. Difference between rest and spread?**

Rest collects values; spread expands values.

**Q7. What are default parameters?**

Parameters that receive fallback values when arguments are missing or `undefined`.

**Q8. What is an IIFE?**

A function expression that executes immediately after creation.

[⬆ Back to Table of Contents](#table-of-contents)

---

## Quick Revision Checklist

- [ ] Function declaration vs expression
- [ ] Arrow function syntax
- [ ] Regular function vs arrow function
- [ ] `this` behavior
- [ ] Default parameters
- [ ] Rest vs spread
- [ ] Callback functions
- [ ] Higher-order functions
- [ ] IIFE

**Suggested filename:** `06-javascript-functions-important.md`

**VS Code Preview:** `Ctrl + Shift + V`

**Next Topic:** JavaScript – The `this` Keyword, `call()`, `apply()`, `bind()` & Function Borrowing.
