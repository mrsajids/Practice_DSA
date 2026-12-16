# `this`, `call()`, `apply()`, `bind()` & Function Borrowing

> Interview revision notes \| Read the summary first, then use the links
> to jump to any section.

## Topic Navigation

1.  [Quick Summary](#1-quick-summary)
2.  [What is `this`?](#2-what-is-this)
3.  [How JavaScript Determines
    `this`](#3-how-javascript-determines-this)
4.  [Global Context and Strict Mode](#4-global-context-and-strict-mode)
5.  [Object Method: `this` Refers to the
    Object](#5-object-method-this-refers-to-the-object)
6.  [The Lost `this` Problem](#6-the-lost-this-problem)
7.  [Arrow Functions and `this`](#7-arrow-functions-and-this)
8.  [`call()`](#8-call)
9.  [`apply()`](#9-apply)
10. [`bind()`](#10-bind)
11. [Function Borrowing](#11-function-borrowing)
12. [Important Differences: `call`, `apply`,
    `bind`](#12-important-differences-call-apply-bind)
13. [Common Interview Traps](#13-common-interview-traps)
14. [Interview Questions and
    Answers](#14-interview-questions-and-answers)
15. [Practice Questions](#15-practice-questions)
16. [Final Revision Checklist](#16-final-revision-checklist)

------------------------------------------------------------------------

## 1. Quick Summary

  -----------------------------------------------------------------------
  Concept                             Meaning
  ----------------------------------- -----------------------------------
  `this`                              A value determined by how a
                                      function is called.

  `call()`                            Calls a function immediately with a
                                      chosen `this` and arguments passed
                                      individually.

  `apply()`                           Calls a function immediately with a
                                      chosen `this` and arguments passed
                                      as an array (or array-like value).

  `bind()`                            Returns a new function with `this`
                                      (and optionally initial arguments)
                                      fixed.

  Function borrowing                  Reusing a method from one object
                                      with another object as its `this`.
  -----------------------------------------------------------------------

**Most important rule:** For a regular function, `this` is generally
determined by the call site --- the way the function is invoked --- not
by where the function was written.

## 2. What is `this`?

`this` is a special keyword available inside functions. It refers to the
value associated with the current function call.

``` js
const user = {
  name: "Sajeed",
  greet() {
    console.log(this.name);
  }
};

user.greet(); // "Sajeed"
```

Here, `user.greet()` is called as an object method. Therefore, `this`
refers to `user`.

Remember: - `this` is not automatically the object in which a function
is written. - For regular functions, inspect the call site to understand
`this`. - Arrow functions do not create their own `this`; they capture
it lexically.

## 3. How JavaScript Determines `this`

For a regular function, use these common rules:

1.  **Method call:** `obj.method()` → `this` is `obj`.
2.  **Explicit binding:** `fn.call(obj)`, `fn.apply(obj)`, or
    `fn.bind(obj)` → the supplied object is used as `this` (subject to
    the rules and limitations of the function).
3.  **Constructor call:** `new Fn()` → `this` is the newly created
    instance.
4.  **Plain function call:** `fn()` → `this` is the global object in
    non-strict mode, and `undefined` in strict mode.
5.  **Arrow function:** `this` comes from the surrounding lexical scope;
    the call site does not change it.

These rules are a practical interview model. Bound functions and arrow
functions have special behavior, so do not treat every function as
having dynamically changeable `this`.

## 4. Global Context and Strict Mode

### Non-strict mode

In a browser, a plain regular-function call generally gets `window` as
`this`.

``` js
function showThis() {
  console.log(this);
}

showThis(); // window (in a browser, non-strict script)
```

### Strict mode

``` js
"use strict";

function showThis() {
  console.log(this);
}

showThis(); // undefined
```

**Interview point:** A plain function call does not always make `this`
equal to the global object. Strict mode changes the result.

> Environment note: Browser scripts, ES modules, Node.js modules, and
> REPL environments can differ in their top-level/global behavior. The
> examples above describe a plain function call, not every top-level
> `this` situation.

## 5. Object Method: `this` Refers to the Object

``` js
const employee = {
  name: "Alex",
  role: "Developer",
  getDetails() {
    return `${this.name} is a ${this.role}`;
  }
};

console.log(employee.getDetails());
// Alex is a Developer
```

The call site is `employee.getDetails()`, so `this` is `employee`.

### Nested objects

``` js
const company = {
  name: "Acme",
  department: {
    name: "Engineering",
    showName() {
      console.log(this.name);
    }
  }
};

company.department.showName(); // "Engineering"
```

`this` is the object immediately to the left of the method at the call
site: `company.department`.

## 6. The Lost `this` Problem

When you extract a method and call it as a standalone function, the
original object context is lost.

``` js
const user = {
  name: "Sajeed",
  greet() {
    console.log(this.name);
  }
};

const greetFn = user.greet;
greetFn(); // undefined in strict mode
```

Why? The call is now `greetFn()`, not `user.greet()`.

### Fix 1: Use `bind()`

``` js
const greetFn = user.greet.bind(user);
greetFn(); // "Sajeed"
```

### Fix 2: Use a wrapper function

``` js
const greetFn = () => user.greet();
greetFn(); // "Sajeed"
```

The wrapper calls the method through `user`, preserving the method-call
receiver.

## 7. Arrow Functions and `this`

Arrow functions do not have their own `this`. They capture `this` from
the surrounding lexical scope.

``` js
const user = {
  name: "Sajeed",
  regularFunction() {
    console.log(this.name);
  },
  arrowFunction: () => {
    console.log(this.name);
  }
};

user.regularFunction(); // "Sajeed"
// user.arrowFunction() does not use `user` as its `this`.
```

The arrow function's `this` comes from the scope where the arrow was
created, not from `user.arrowFunction()`.

### A useful object-method pattern

``` js
const user = {
  name: "Sajeed",
  greetLater() {
    setTimeout(() => {
      console.log(this.name);
    }, 100);
  }
};

user.greetLater(); // "Sajeed"
```

The arrow callback captures `this` from `greetLater()`, where `this` is
`user`.

### Can `call`, `apply`, or `bind` change an arrow function's `this`?

No. They cannot replace an arrow function's lexical `this`.

``` js
const arrow = () => console.log(this);

arrow.call({ name: "Alex" }); // Still uses the lexical `this`
```

**Interview point:** Use arrow functions for callbacks when you want
surrounding `this`. Use regular methods when the method should receive
its object as `this`.

## 8. `call()`

`call()` invokes a function immediately, allowing you to choose its
`this` value. Pass the remaining arguments individually.

**Syntax:**

``` js
functionName.call(thisArg, arg1, arg2, ...);
```

**Example:**

``` js
function introduce(city, country) {
  console.log(
    `${this.name} lives in ${city}, ${country}`
  );
}

const user = { name: "Sajeed" };

introduce.call(user, "Pune", "India");
// Sajeed lives in Pune, India
```

Here: - `user` becomes `this`. - `"Pune"` and `"India"` are passed as
normal arguments. - The function executes immediately.

## 9. `apply()`

`apply()` is similar to `call()`, but it accepts the function arguments
as an array or array-like value.

**Syntax:**

``` js
functionName.apply(thisArg, [arg1, arg2, ...]);
```

**Example:**

``` js
function introduce(city, country) {
  console.log(`${this.name} lives in ${city}, ${country}`);
}

const user = { name: "Sajeed" };

introduce.apply(user, ["Pune", "India"]);
// Sajeed lives in Pune, India
```

### Example: Finding the maximum value

``` js
const numbers = [10, 25, 8, 90, 45];

console.log(Math.max.apply(null, numbers)); // 90
```

Modern JavaScript usually uses spread syntax for this:

``` js
console.log(Math.max(...numbers)); // 90
```

## 10. `bind()`

`bind()` does not execute the function immediately. It returns a new
function with `this` permanently bound to the supplied value.

**Syntax:**

``` js
const newFunction = functionName.bind(thisArg, arg1, arg2, ...);
```

**Example:**

``` js
const user = {
  name: "Sajeed"
};

function greet(city) {
  console.log(`Hello ${this.name} from ${city}`);
}

const boundGreet = greet.bind(user, "Pune");

boundGreet(); // Hello Sajeed from Pune
```

### Partial application

`bind()` can also pre-fill some arguments.

``` js
function multiply(a, b) {
  return a * b;
}

const double = multiply.bind(null, 2);

console.log(double(5)); // 10
console.log(double(8)); // 16
```

Here, the first argument (`a`) is preset to `2`. This is called partial
application.

### Important: `bind()` creates a new function

``` js
const bound1 = greet.bind(user);
const bound2 = greet.bind(user);

console.log(bound1 === bound2); // false
```

Each call to `bind()` creates a distinct function.

## 11. Function Borrowing

Function borrowing means using a method belonging to one object with
another object, without copying the method.

``` js
const person1 = {
  name: "Alex",
  greet() {
    console.log(`Hello, ${this.name}`);
  }
};

const person2 = {
  name: "Sam"
};

person1.greet.call(person2); // Hello, Sam
```

`person2` borrows `greet()` from `person1`. The method runs with
`person2` as `this`.

### Borrowing a method that accepts arguments

``` js
const person1 = {
  fullName(city, country) {
    return `${this.firstName} ${this.lastName}, ${city}, ${country}`;
  }
};

const person2 = {
  firstName: "Sam",
  lastName: "Taylor"
};

console.log(
  person1.fullName.call(person2, "Pune", "India")
);
// Sam Taylor, Pune, India
```

### Borrowing built-in methods

A classic example is borrowing `Array.prototype` methods for array-like
objects:

``` js
function showArguments() {
  const args = Array.prototype.slice.call(arguments);
  console.log(args);
}

showArguments("a", "b", "c"); // ["a", "b", "c"]
```

In modern JavaScript, you can usually write:

``` js
function showArguments() {
  const args = Array.from(arguments);
  console.log(args);
}
```

## 12. Important Differences: `call()`, `apply()`, `bind()`

  -----------------------------------------------------------------------
  Feature           `call()`          `apply()`         `bind()`
  ----------------- ----------------- ----------------- -----------------
  Executes          Yes               Yes               No
  immediately?                                          

  Returns           Function's result Function's result New function

  Arguments         Individually      Array /           Individually; can
                                      array-like        preset them

  Main use          Invoke with       Invoke with       Save a function
                    chosen `this`     chosen `this` and with fixed `this`
                                      an argument list  
  -----------------------------------------------------------------------

### Same function, three approaches

``` js
function add(a, b) {
  return a + b;
}

console.log(add.call(null, 10, 20));   // 30
console.log(add.apply(null, [10, 20])); // 30

const addBound = add.bind(null, 10);
console.log(addBound(20)); // 30
```

For a function that does not use `this`, `null` is commonly supplied as
the `thisArg`. In strict mode, `null` remains `null`; in non-strict
regular functions, `null`/`undefined` are substituted with the global
object.

## 13. Common Interview Traps

### Trap 1: Method copied into a variable

``` js
const user = {
  name: "Alex",
  getName() {
    return this.name;
  }
};

const fn = user.getName;
console.log(fn()); // undefined in strict mode
```

Reason: `fn()` is a plain function call. It is no longer called as
`user.getName()`.

### Trap 2: Arrow function as an object method

``` js
const user = {
  name: "Alex",
  getName: () => this.name
};

console.log(user.getName()); // Not "Alex"
```

Reason: An arrow function does not get `this` from the object method
call.

### Trap 3: `bind()` does not execute the function

``` js
function greet() {
  console.log("Hello");
}

const result = greet.bind({});
console.log(result); // A function
result();             // Hello
```

### Trap 4: Rebinding a bound function

``` js
function showName() {
  console.log(this.name);
}

const first = showName.bind({ name: "Alex" });
const second = first.bind({ name: "Sam" });

second(); // Alex
```

For an ordinary bound function, a later `bind()` does not replace the
`this` established by the first bind. (A bound function called with
`new` has additional constructor behavior.)

### Trap 5: `this` in a callback

``` js
const user = {
  name: "Alex",
  greet() {
    setTimeout(function () {
      console.log(this.name);
    }, 100);
  }
};

user.greet(); // Does not reliably print "Alex"
```

The regular callback is called by the timer mechanism, not as `user`'s
method. Use an arrow callback or bind the callback.

### Trap 6: Constructor call with a bound function

``` js
function Person(name) {
  this.name = name;
}

const BoundPerson = Person.bind({ name: "Ignored" });
const person = new BoundPerson("Alex");

console.log(person.name); // "Alex"
```

When a bound function is invoked with `new`, the newly created instance
becomes `this`; the bound `thisArg` is ignored. Bound arguments, if any,
are still applied.

## 14. Interview Questions and Answers

**Q1. What is `this` in JavaScript?**

`this` is a value available inside a function. For regular functions,
its value is generally determined by how the function is called.

**Q2. What is the difference between `call()` and `apply()`?**

Both invoke a function immediately with a chosen `this`. `call()` takes
arguments individually, while `apply()` takes them as an array or
array-like value.

**Q3. What is the difference between `call()` and `bind()`?**

`call()` executes the function immediately. `bind()` returns a new
function that can be executed later.

**Q4. Can we change `this` of an arrow function using `call()` or
`bind()`?**

No. An arrow function captures `this` from its surrounding lexical
scope.

**Q5. What is function borrowing?**

It is reusing a method from one object with another object as its
`this`, commonly using `call()` or `apply()`.

**Q6. Why does `this` become `undefined` when a method is assigned to a
variable?**

Because calling the variable as `fn()` is a plain function call. The
original object is no longer the receiver. In strict mode, `this` is
`undefined`.

**Q7. Does `bind()` modify the original function?**

No. It returns a new bound function; the original function remains
unchanged.

**Q8. Can a bound function be used as a constructor?**

Yes, if the target function is constructible. When called with `new`,
the new instance becomes `this`, and the bound `thisArg` is ignored.

## 15. Practice Questions

Try to predict the output before running each example.

### Question 1

``` js
const user = {
  name: "Alex",
  show() {
    console.log(this.name);
  }
};

user.show();
```

```{=html}
<details>
```
```{=html}
<summary>
```
Answer
```{=html}
</summary>
```
`Alex` --- the method is called through `user`, so `this` is `user`.

```{=html}
</details>
```
### Question 2

``` js
const user = {
  name: "Alex",
  show() {
    console.log(this.name);
  }
};

const fn = user.show;
fn();
```

```{=html}
<details>
```
```{=html}
<summary>
```
Answer
```{=html}
</summary>
```
In strict mode, `undefined` is printed. The function is called without
`user` as its receiver. In a non-strict browser script, it may read
`window.name` instead.

```{=html}
</details>
```
### Question 3

``` js
function show(city, country) {
  console.log(`${this.name} - ${city} - ${country}`);
}

const user = { name: "Sam" };

show.call(user, "Pune", "India");
show.apply(user, ["Pune", "India"]);
```

```{=html}
<details>
```
```{=html}
<summary>
```
Answer
```{=html}
</summary>
```
Both print `Sam - Pune - India`. The difference is how arguments are
supplied.

```{=html}
</details>
```
### Question 4

``` js
function greet() {
  console.log(this.name);
}

const user = { name: "Alex" };
const fn = greet.bind(user);

fn();
```

```{=html}
<details>
```
```{=html}
<summary>
```
Answer
```{=html}
</summary>
```
`Alex` --- `bind()` returns a function whose `this` is bound to `user`.

```{=html}
</details>
```
### Question 5

``` js
const user = {
  name: "Alex",
  show: () => console.log(this.name)
};

user.show.call({ name: "Sam" });
```

```{=html}
<details>
```
```{=html}
<summary>
```
Answer
```{=html}
</summary>
```
It does not print `Sam`. The arrow function's `this` is lexical, so
`call()` cannot replace it. The exact displayed value depends on the
surrounding environment.

```{=html}
</details>
```
## 16. Final Revision Checklist

Before moving to the next topic, make sure you can explain these without
looking:

-   [ ] What `this` means and why the call site matters.
-   [ ] `this` in an object method.
-   [ ] `this` in a plain function call and the effect of strict mode.
-   [ ] Why extracting a method can lose its original `this`.
-   [ ] How arrow functions capture lexical `this`.
-   [ ] Difference between `call()`, `apply()`, and `bind()`.
-   [ ] What function borrowing means.
-   [ ] Why `bind()` returns a new function instead of executing
    immediately.
-   [ ] What happens when a bound function is called with `new`.

**One-line memory trick:**

-   `call` → execute now, arguments one by one.
-   `apply` → execute now, arguments in an array.
-   `bind` → execute later, returns a new function.

------------------------------------------------------------------------

[Back to Topic Navigation](#topic-navigation)
