# JavaScript – Data Types, Type Coercion & Type Conversion

## Topic Summary

Click a topic to jump to its explanation.

1. [What are Data Types?](#1-what-are-data-types)
2. [Primitive Data Types](#2-primitive-data-types)
3. [Non-Primitive Data Types](#3-non-primitive-data-types)
4. [typeof Operator](#4-typeof-operator)
5. [What is Type Coercion?](#5-what-is-type-coercion)
6. [Implicit Type Conversion](#6-implicit-type-conversion)
7. [Explicit Type Conversion](#7-explicit-type-conversion)
8. [Difference between == and ===](#8-difference-between--and-)
9. [Truthy and Falsy Values](#9-truthy-and-falsy-values)
10. [Interview Output-Based Questions](#10-interview-output-based-questions)
11. [Interview Key Points](#11-interview-key-points)

---

## 1. What are Data Types?

Data types define the type of value a variable can store.

JavaScript is a **dynamically typed language**, which means we don't need to explicitly specify the data type when declaring a variable.

### Example

```javascript
let a = 10;
a = "Hello";
a = true;
```

All three assignments are valid.

JavaScript determines the type of the value at runtime.

JavaScript has two main categories of data types:

1. Primitive Data Types
2. Non-Primitive (Reference) Data Types

---

## 2. Primitive Data Types

Primitive data types represent single values.

JavaScript has 7 primitive data types.

| Data Type | Example | Description |
|---|---|---|
| String | `"Hello"` | Text |
| Number | `10`, `10.5` | Integer and floating-point numbers |
| Boolean | `true`, `false` | Logical values |
| Undefined | `undefined` | Variable declared but not assigned |
| Null | `null` | Intentional absence of value |
| BigInt | `123n` | Large integers |
| Symbol | `Symbol("id")` | Unique identifiers |

### 1. String

```javascript
let name = "John";
console.log(typeof name); // string
```

### 2. Number

```javascript
let age = 25;
let price = 99.99;

console.log(typeof age);   // number
console.log(typeof price); // number
```

JavaScript uses the `number` type for both integers and floating-point numbers.

### 3. Boolean

```javascript
let isActive = true;

console.log(typeof isActive); // boolean
```

### 4. Undefined

```javascript
let a;

console.log(a);        // undefined
console.log(typeof a); // undefined
```

A variable declared without an assigned value has the value `undefined`.

### 5. Null

```javascript
let user = null;

console.log(user);        // null
console.log(typeof user); // object
```

**Important interview point:**

`typeof null` returns `"object"` because of a historical JavaScript behavior.

It is a known language quirk, not because null is actually an object.

### 6. BigInt

```javascript
let num = 12345678901234567890n;

console.log(typeof num); // bigint
```

BigInt is used to represent integers larger than the safe integer range of Number.

### 7. Symbol

```javascript
let id1 = Symbol("id");
let id2 = Symbol("id");

console.log(id1 === id2); // false
```

Every Symbol call creates a unique symbol value.

---

## 3. Non-Primitive Data Types

Non-primitive values are objects.

They can store collections of data or more complex structures.

Common examples:

- Object
- Array
- Function

### 1. Object

```javascript
let user = {
  name: "John",
  age: 25
};

console.log(typeof user); // object
```

### 2. Array

```javascript
let numbers = [10, 20, 30];

console.log(typeof numbers); // object
```

**Important:** Arrays are a special type of object in JavaScript.

To check whether a value is an array:

```javascript
console.log(Array.isArray(numbers)); // true
```

### 3. Function

```javascript
function greet() {
  console.log("Hello");
}

console.log(typeof greet); // function
```

Functions are callable objects.

### Primitive vs Non-Primitive

| Feature | Primitive | Non-Primitive |
|---|---|---|
| Values | Single values | Objects and collections |
| Mutability | Immutable | Objects can be mutable |
| Assignment | Value is copied | Object reference is copied |
| Comparison | By value | Objects by identity |
| Examples | String, Number, Boolean | Object, Array, Function |

### Example: Primitive Copy

```javascript
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20
```

Changing `b` does not affect `a`.

### Example: Object Reference

```javascript
let obj1 = { name: "John" };

let obj2 = obj1;

obj2.name = "Sam";

console.log(obj1.name); // Sam
console.log(obj2.name); // Sam
```

Both variables refer to the same object.

---

## 4. typeof Operator

The `typeof` operator returns a string representing the type of a value.

### Examples

```javascript
console.log(typeof "Hello");    // string
console.log(typeof 10);         // number
console.log(typeof true);       // boolean
console.log(typeof undefined);  // undefined
console.log(typeof null);       // object
console.log(typeof 123n);        // bigint
console.log(typeof Symbol());    // symbol
console.log(typeof {});          // object
console.log(typeof []);          // object
console.log(typeof function(){}); // function
```

### Important typeof Interview Questions

```javascript
console.log(typeof NaN);       // number
console.log(typeof Infinity);  // number
console.log(typeof []);        // object
console.log(typeof null);      // object
console.log(typeof function(){}); // function
```

Remember these special cases.

---

## 5. What is Type Coercion?

Type Coercion is the process by which JavaScript automatically or implicitly converts one data type into another.

There are two types:

1. Implicit Type Conversion
2. Explicit Type Conversion

---

## 6. Implicit Type Conversion

Implicit conversion happens automatically when JavaScript converts a value to another type during an operation.

### 1. String Conversion

When a string is combined with another value using `+`, JavaScript generally converts the other value into a string.

```javascript
console.log("5" + 2);    // "52"
console.log("Hello" + 10); // "Hello10"
console.log(5 + "10");   // "510"
```

### 2. Number Conversion

Arithmetic operators other than `+` generally convert operands to numbers when possible.

```javascript
console.log("10" - 5);  // 5
console.log("10" * 2);  // 20
console.log("10" / 2);  // 5
```

### 3. Boolean Conversion

JavaScript converts values to Boolean in conditions.

```javascript
if ("Hello") {
  console.log("Truthy");
}
```

Output:

```text
Truthy
```

### More Examples

```javascript
console.log("5" + 2);    // "52"
console.log("5" - 2);    // 3
console.log("5" * 2);    // 10
console.log("5" / 2);    // 2.5
console.log(true + 1);   // 2
console.log(false + 1);  // 1
console.log(null + 1);   // 1
console.log(undefined + 1); // NaN
```

**Important:** The `+` operator can perform either string concatenation or numeric addition depending on its operands.

---

## 7. Explicit Type Conversion

Explicit conversion happens when a developer manually converts a value from one type to another.

### 1. String()

```javascript
let num = 100;

let result = String(num);

console.log(result);        // "100"
console.log(typeof result); // string
```

### 2. Number()

```javascript
let value = "123";

let result = Number(value);

console.log(result);        // 123
console.log(typeof result); // number
```

### 3. Boolean()

```javascript
console.log(Boolean(1));        // true
console.log(Boolean(0));        // false
console.log(Boolean("Hello"));  // true
console.log(Boolean(""));       // false
```

### 4. parseInt()

Converts a string into an integer by parsing from the beginning.

```javascript
console.log(parseInt("100"));     // 100
console.log(parseInt("100.50"));  // 100
console.log(parseInt("100px"));   // 100
```

### 5. parseFloat()

Parses a floating-point number from a string.

```javascript
console.log(parseFloat("10.50"));    // 10.5
console.log(parseFloat("10.50px"));  // 10.5
```

### Number() vs parseInt() vs parseFloat()

| Method | Example | Output |
|---|---|---|
| Number() | `Number("10.5")` | 10.5 |
| parseInt() | `parseInt("10.5")` | 10 |
| parseFloat() | `parseFloat("10.5")` | 10.5 |
| Number() | `Number("10px")` | NaN |
| parseInt() | `parseInt("10px")` | 10 |

---

## 8. Difference between == and ===

This is one of the most frequently asked JavaScript interview questions.

### == (Loose Equality)

- Compares values after performing type conversion when required.
- Does not require both operands to have the same type.

```javascript
console.log(5 == "5"); // true
```

JavaScript converts the string `"5"` to a number before comparison.

### === (Strict Equality)

- Compares values without performing type coercion.
- Checks both value and type.

```javascript
console.log(5 === "5"); // false
```

One is a number and the other is a string.

### Comparison Table

| Expression | Output |
|---|---|
| `5 == "5"` | true |
| `5 === "5"` | false |
| `10 == 10` | true |
| `10 === 10` | true |
| `true == 1` | true |
| `true === 1` | false |
| `null == undefined` | true |
| `null === undefined` | false |
| `0 == false` | true |
| `0 === false` | false |

### Important Object Comparison

```javascript
let a = {};
let b = {};

console.log(a == b);  // false
console.log(a === b); // false
```

**Why?**

Each object has a different identity, even though both objects are empty.

```javascript
let a = {};
let b = a;

console.log(a === b); // true
```

Both variables reference the same object.

**Interview Tip:** Prefer `===` unless you specifically need loose equality.

---

## 9. Truthy and Falsy Values

JavaScript values are either truthy or falsy when converted to Boolean.

### Falsy Values

There are 8 commonly tested falsy values:

| Value | Boolean Conversion |
|---|---|
| false | false |
| 0 | false |
| -0 | false |
| 0n | false |
| "" | false |
| null | false |
| undefined | false |
| NaN | false |

Everything else is truthy, including empty arrays and empty objects.

### Truthy Examples

```javascript
console.log(Boolean("Hello")); // true
console.log(Boolean(1));       // true
console.log(Boolean([]));      // true
console.log(Boolean({}));      // true
console.log(Boolean("0"));     // true
console.log(Boolean("false")); // true
```

### Important Interview Question

Why is an empty array truthy?

```javascript
if ([]) {
  console.log("Executed");
}
```

Output:

```text
Executed
```

Because arrays are objects, and objects are truthy in JavaScript.

---

## 10. Interview Output-Based Questions

Try predicting the output before running the code.

### Question 1

```javascript
console.log(1 + "2" + 3);
```

**Output:**

```text
123
```

Explanation: String concatenation happens after the first string operand is encountered.

### Question 2

```javascript
console.log(1 + 2 + "3");
```

**Output:**

```text
33
```

Explanation:

1. `1 + 2` = 3
2. `3 + "3"` = "33"

### Question 3

```javascript
console.log("5" - 2);
console.log("5" + 2);
```

**Output:**

```text
3
52
```

### Question 4

```javascript
console.log([] == false);
```

**Output:**

```text
true
```

Explanation:

- `[]` converts to an empty string.
- `""` converts to `0` during loose equality comparison.
- `false` converts to `0`.
- Therefore, `0 == 0` is true.

### Question 5

```javascript
console.log(null == undefined);
console.log(null === undefined);
```

**Output:**

```text
true
false
```

### Question 6

```javascript
console.log(typeof NaN);
console.log(NaN === NaN);
```

**Output:**

```text
number
false
```

NaN is not equal to itself.

Use `Number.isNaN()` to check for NaN.

```javascript
console.log(Number.isNaN(NaN)); // true
```

### Question 7

```javascript
console.log(Boolean("false"));
console.log(Boolean(""));
```

**Output:**

```text
true
false
```

The string `"false"` is non-empty, so it is truthy.

---

## 11. Interview Key Points

| Concept | Remember |
|---|---|
| Data Types | Primitive and Non-Primitive |
| Primitive Types | 7 types |
| Non-Primitive | Objects, Arrays, Functions |
| typeof null | object |
| typeof NaN | number |
| typeof [] | object |
| Array.isArray() | Checks whether a value is an array |
| Type Coercion | Automatic type conversion |
| Implicit Conversion | Conversion performed automatically |
| Explicit Conversion | Conversion performed manually |
| == | Loose equality |
| === | Strict equality |
| Truthy | Converts to true |
| Falsy | Converts to false |
| NaN | Not a Number |

### Important Interview Questions

1. What are the different data types in JavaScript?
2. What is the difference between primitive and non-primitive data types?
3. Why does `typeof null` return object?
4. What is the difference between undefined and null?
5. What is type coercion?
6. What is the difference between implicit and explicit conversion?
7. What is the difference between `==` and `===`?
8. What are truthy and falsy values?
9. Why is an empty array truthy?
10. What is the difference between `Number()`, `parseInt()` and `parseFloat()`?
11. Why does `typeof NaN` return number?
12. Why is `NaN === NaN` false?

---

## Quick Revision

- JavaScript has 7 primitive data types.
- Objects, arrays and functions are non-primitive values.
- JavaScript is dynamically typed.
- `typeof null` returns `"object"`.
- `typeof NaN` returns `"number"`.
- Type Coercion means automatic or implicit type conversion.
- Explicit Conversion means manually converting values.
- `==` compares after coercion when required.
- `===` compares without type coercion.
- Empty arrays and empty objects are truthy.
- There are 8 commonly tested falsy values.

---

**Next Topic:** JavaScript – Operators, Equality, Optional Chaining & Short-Circuit Evaluation.