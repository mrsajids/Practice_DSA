# JavaScript – `this`, `call()`, `apply()`, `bind()` & Function Borrowing

## Topic Navigation
1. [Quick Summary](#1-quick-summary)
2. [`this` Keyword](#2-this-keyword)
3. [How `this` Works](#3-how-this-works)
4. [Arrow Functions and `this`](#4-arrow-functions-and-this)
5. [`call()`](#5-call)
6. [`apply()`](#6-apply)
7. [`bind()`](#7-bind)
8. [Function Borrowing](#8-function-borrowing)
9. [Interview Differences](#9-interview-differences)
10. [Common Interview Questions](#10-common-interview-questions)
11. [Practice](#11-practice)

---

## 1. Quick Summary

| Concept | Meaning |
|---|---|
| `this` | Value determined by how a regular function is called. |
| `call()` | Calls a function immediately; arguments passed individually. |
| `apply()` | Calls a function immediately; arguments passed as an array. |
| `bind()` | Returns a new function with `this` fixed. |
| Function borrowing | Reuse another object's method with a different `this`. |

## 2. `this` Keyword

`this` refers to the object/value associated with the current function call.

```js
const user = {
  name: "Alex",
  greet() {
    console.log(this.name);
  }
};

user.greet(); // Alex
```

**Remember:** For regular functions, `this` depends on how the function is called, not where it is defined.

## 3. How `this` Works

| Call type | `this` |
|---|---|
| `user.greet()` | `user` |
| `fn()` in strict mode | `undefined` |
| `fn()` in non-strict mode (browser) | `window` |
| `new Person()` | Newly created instance |
| Arrow function | Inherited from surrounding scope |

### Lost `this`

```js
const user = {
  name: "Alex",
  greet() {
    console.log(this.name);
  }
};

const fn = user.greet;
fn(); // undefined in strict mode
```

The method was extracted, so it is now called as a plain function.

## 4. Arrow Functions and `this`

Arrow functions do not have their own `this`. They inherit it from the surrounding scope.

```js
const user = {
  name: "Alex",
  greet() {
    setTimeout(() => {
      console.log(this.name);
    }, 100);
  }
};

user.greet(); // Alex
```

**Interview point:** `call()`, `apply()`, and `bind()` cannot change an arrow function's `this`.

## 5. `call()`

Executes a function immediately with a specified `this`. Arguments are passed individually.

```js
function greet(city, country) {
  console.log(`${this.name} from ${city}, ${country}`);
}

const user = { name: "Alex" };

greet.call(user, "Pune", "India");
// Alex from Pune, India
```

## 6. `apply()`

Same as `call()`, but arguments are passed as an array or array-like value.

```js
greet.apply(user, ["Pune", "India"]);
// Alex from Pune, India
```

## 7. `bind()`

Returns a new function with `this` fixed. It does not execute immediately.

```js
const greetUser = greet.bind(user, "Pune");

greetUser("India");
// Alex from Pune, India
```

`bind()` can also preset arguments (partial application).

## 8. Function Borrowing

Using one object's method with another object as `this`.

```js
const person1 = {
  name: "Alex",
  greet() {
    console.log(this.name);
  }
};

const person2 = { name: "Sam" };

person1.greet.call(person2); // Sam
```

`person2` borrows the `greet()` method from `person1`.

## 9. Interview Differences

| Feature | `call()` | `apply()` | `bind()` |
|---|---|---|---|
| Executes immediately | Yes | Yes | No |
| Returns | Function result | Function result | New function |
| Arguments | Individually | Array | Individually |
| Main use | Invoke now | Invoke now with argument list | Invoke later |

**Memory trick:**
- `call` → comma-separated arguments.
- `apply` → arguments in an array.
- `bind` → returns a function.

## 10. Common Interview Questions

**Q1. What determines `this` in a regular function?**

The way the function is called (the call site).

**Q2. Difference between `call()` and `apply()`?**

Both execute immediately. `call()` takes individual arguments; `apply()` takes an array or array-like value.

**Q3. Difference between `call()` and `bind()`?**

`call()` executes immediately; `bind()` returns a new function.

**Q4. Can we change arrow function `this` using `bind()`?**

No. Arrow functions use lexical `this`.

**Q5. What is function borrowing?**

Using a method from one object with another object as its `this`.

## 11. Practice

Predict the output:

```js
const user = {
  name: "Alex",
  show() {
    console.log(this.name);
  }
};

const fn = user.show;
fn();
```

<details>
<summary>Show answer</summary>

`undefined` in strict mode, because `fn()` is a plain function call and has no `user` receiver.

</details>

```js
function show() {
  console.log(this.name);
}

const user = { name: "Sam" };

show.call(user);
show.apply(user);
show.bind(user)();
```

<details>
<summary>Show answer</summary>

All three print `Sam`. `call()` and `apply()` execute immediately; `bind()` returns a function that is then invoked.

</details>

---

[Back to Topic Navigation](#topic-navigation)
