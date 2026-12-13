# JavaScript – Closures, Lexical Environment & Garbage Collection

## Topic Summary

Click a topic to jump to its explanation.

1. [What is Lexical Environment?](#1-what-is-lexical-environment)
2. [What is Closure?](#2-what-is-closure)
3. [How Closures Work](#3-how-closures-work)
4. [Practical Use Cases of Closures](#4-practical-use-cases-of-closures)
5. [Closure with Loops](#5-closure-with-loops)
6. [Advantages and Disadvantages of Closures](#6-advantages-and-disadvantages-of-closures)
7. [What is Garbage Collection?](#7-what-is-garbage-collection)
8. [Memory Leaks](#8-memory-leaks)
9. [Interview Key Points](#9-interview-key-points)

---

## 1. What is Lexical Environment?

A **Lexical Environment** is an internal structure that stores variable and function bindings and maintains a reference to its outer environment.

In simple words:
- It keeps track of variables available in a particular scope.
- It maintains a reference to the outer lexical environment.
- JavaScript uses it to resolve variable access.

### Example

```javascript
var name = "John";

function outer() {
  var age = 25;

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

**Explanation:**

- Global Lexical Environment contains `name`.
- Outer Lexical Environment contains `age`.
- Inner Lexical Environment can access its own variables and variables from its outer environments.

### Lexical Environment Structure

```text
Inner Lexical Environment
        |
        v
Outer Lexical Environment
        |
        v
Global Lexical Environment
```

JavaScript searches for variables from the current environment towards the outer environment.

---

## 2. What is Closure?

A **Closure** is created when a function remembers and can access variables from its outer lexical environment, even after the outer function has finished executing.

In simple words:

A closure allows an inner function to access variables of its outer function even after the outer function has completed execution.

### Example

```javascript
function outer() {
  let count = 0;

  function inner() {
    count++;
    console.log(count);
  }

  return inner;
}

const counter = outer();

counter(); // 1
counter(); // 2
counter(); // 3
```

**Output:**

```text
1
2
3
```

**Explanation:**

1. `outer()` is executed.
2. A variable `count` is initialized with `0`.
3. The `inner` function is returned.
4. The outer function finishes execution.
5. The returned function still remembers the `count` variable.
6. Every time `counter()` executes, it increments the same `count`.

This is called a **Closure**.

---

## 3. How Closures Work

Let's understand another example.

```javascript
function outer() {
  let message = "Hello";

  function inner() {
    console.log(message);
  }

  return inner;
}

const result = outer();

result();
```

**Output:**

```text
Hello
```

**Why does this work?**

Normally, we might expect the outer function's variables to become unavailable after it finishes execution.

However, the returned inner function maintains access to the outer lexical environment.

Therefore, `message` remains accessible.

### Important Points

- Closures are created when functions retain access to their lexical environment.
- An inner function can access variables from its outer function.
- The outer function does not need to remain on the call stack.
- Referenced variables can remain in memory as long as they are needed.

---

## 4. Practical Use Cases of Closures

### 1. Data Privacy

Closures can be used to create private variables.

```javascript
function createBankAccount() {
  let balance = 1000;

  return {
    deposit(amount) {
      balance += amount;
      console.log(balance);
    },

    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount();

account.deposit(500); 
// 1500

console.log(account.getBalance());
// 1500

console.log(account.balance);
// undefined
```

**Explanation:**

- `balance` cannot be accessed directly from outside.
- It can only be accessed through the returned methods.
- This provides data privacy through closures.

### 2. Counter Function

```javascript
function counter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const increment = counter();

console.log(increment()); // 1
console.log(increment()); // 2
console.log(increment()); // 3
```

### 3. Event Handlers

Closures are useful when event handlers need to remember variables from their surrounding scope.

```javascript
function attachHandler(message) {
  document.getElementById("btn").addEventListener("click", function () {
    console.log(message);
  });
}

attachHandler("Button clicked!");
```

The callback remembers the `message` variable.

### 4. Function Factories

Closures can create functions with different configurations.

```javascript
function multiply(x) {
  return function (y) {
    return x * y;
  };
}

const double = multiply(2);
const triple = multiply(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

---

## 5. Closure with Loops

This is a common JavaScript interview question.

### Example using var

```javascript
for (var i = 1; i <= 3; i++) {
  setTimeout(function () {
    console.log(i);
  }, 1000);
}
```

**Output after approximately 1 second:**

```text
4
4
4
```

**Why?**

- `var` is function-scoped.
- All callbacks share the same `i` variable.
- The loop finishes before the callbacks execute.
- At that point, `i` is `4`.

### Solution using let

```javascript
for (let i = 1; i <= 3; i++) {
  setTimeout(function () {
    console.log(i);
  }, 1000);
}
```

**Output:**

```text
1
2
3
```

**Why?**

`let` creates a separate binding for each loop iteration, which each callback remembers.

### Solution using Closure with var

```javascript
for (var i = 1; i <= 3; i++) {
  (function (j) {
    setTimeout(function () {
      console.log(j);
    }, 1000);
  })(i);
}
```

**Output:**

```text
1
2
3
```

**Explanation:**

- An IIFE (Immediately Invoked Function Expression) executes immediately.
- Each iteration passes the current value of `i` as `j`.
- Each function invocation gets its own `j`.
- The callback remembers its own `j` through closure.

---

## 6. Advantages and Disadvantages of Closures

### Advantages

1. Data privacy and encapsulation.
2. Maintaining state between function calls.
3. Creating function factories.
4. Useful in callbacks and event handlers.
5. Helps implement module patterns.

### Disadvantages

1. Variables retained by closures may consume memory longer than necessary.
2. Unnecessary references can contribute to memory leaks.
3. Debugging nested closures can become difficult.
4. Improperly managed event listeners can retain unnecessary references.

---

## 7. What is Garbage Collection?

**Garbage Collection (GC)** is the process by which JavaScript automatically identifies and reclaims memory that is no longer reachable or needed.

In simple words:

JavaScript automatically manages memory and removes unreachable objects.

### Example

```javascript
function test() {
  let user = {
    name: "John"
  };

  console.log(user.name);
}

test();
```

After the function finishes, if the object is no longer reachable, it becomes eligible for garbage collection.

### How Garbage Collection Works

JavaScript engines commonly use a Mark-and-Sweep approach.

**Step 1: Mark**

The garbage collector identifies reachable objects starting from roots such as global references and active execution contexts.

**Step 2: Sweep**

Objects that are not reachable are identified as garbage and their memory can be reclaimed.

### Mark-and-Sweep Visualization

```text
        GC Roots
           |
           v
       Object A
           |
           v
       Object B

       Object C
       (Unreachable)
           |
           v
       Can be collected
```

### Important Points

- JavaScript manages memory automatically.
- Developers do not manually free ordinary JavaScript objects.
- Unreachable objects are eligible for garbage collection.
- Garbage collection timing is controlled by the JavaScript engine.

---

## 8. Memory Leaks

A **Memory Leak** occurs when memory is no longer needed by an application but remains reachable, preventing garbage collection.

### Common Causes

#### 1. Unnecessary Global Variables

```javascript
function test() {
  userData = "John"; // Accidentally creates a global in non-strict mode
}
```

Use `let`, `const`, or `var` to declare variables properly.

#### 2. Forgotten Event Listeners

```javascript
function handleClick() {
  console.log("Clicked");
}

document.addEventListener("click", handleClick);

// Remove when no longer needed
document.removeEventListener("click", handleClick);
```

#### 3. Unnecessary Closures

Closures can retain references to objects that are no longer needed.

Avoid keeping unnecessary references alive.

#### 4. Unremoved Timers

```javascript
const timer = setInterval(() => {
  console.log("Running");
}, 1000);

// Stop when no longer needed
clearInterval(timer);
```

### How to Prevent Memory Leaks

- Remove unnecessary event listeners.
- Clear unused intervals and timeouts.
- Avoid unnecessary global variables.
- Release references when they are no longer needed.
- Clean up resources when components unmount in React.

---

## 9. Interview Key Points

| Concept | Remember |
|---|---|
| Lexical Environment | Stores bindings and references to outer environments |
| Closure | Function retains access to its lexical environment |
| Inner Function | Can access outer function variables |
| Data Privacy | Closures can create private variables |
| Function Factory | Creates customized functions |
| IIFE | Immediately Invoked Function Expression |
| Garbage Collection | Automatic memory management |
| Mark-and-Sweep | Common garbage collection approach |
| Memory Leak | Unnecessary reachable memory remains allocated |

### Important Interview Questions

1. What is a Closure in JavaScript?
2. What is a Lexical Environment?
3. What is the relationship between Closure and Lexical Scope?
4. Can you explain a closure with a practical example?
5. What are the real-world use cases of closures?
6. How can closures be used for data privacy?
7. Why does `var` produce unexpected output in a loop with `setTimeout`?
8. How can you fix the loop closure problem?
9. What is Garbage Collection?
10. What is the Mark-and-Sweep algorithm?
11. What is a Memory Leak?
12. What are common causes of memory leaks in JavaScript?

---

## Quick Revision

- Lexical Environment → Stores variable bindings and outer environment reference.
- Closure → Function remembers its surrounding lexical environment.
- Data Privacy → Closures can maintain private variables.
- IIFE → Immediately Invoked Function Expression.
- Function Factory → Creates functions with customized behavior.
- Garbage Collection → Automatic memory management.
- Mark-and-Sweep → Identifies and reclaims unreachable objects.
- Memory Leak → Unnecessary reachable memory remains allocated.

---

**Next Topic:** JavaScript – Data Types, Type Coercion & Type Conversion.