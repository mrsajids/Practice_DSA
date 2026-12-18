# JavaScript – Topic 12: Asynchronous JavaScript

## 📌 Topic Navigation

1. [Synchronous vs Asynchronous JavaScript](#1-synchronous-vs-asynchronous-javascript)
2. [Callbacks](#2-callbacks)
3. [Callback Hell](#3-callback-hell)
4. [Promises](#4-promises)
5. [Promise Chaining](#5-promise-chaining)
6. [Promise States](#6-promise-states)
7. [async and await](#7-async-and-await)
8. [Error Handling](#8-error-handling)
9. [Promise vs async/await](#9-promise-vs-asyncawait)
10. [Important Interview Questions](#10-important-interview-questions)
11. [Output-Based Practice](#11-output-based-practice)

---

## 1. Synchronous vs Asynchronous JavaScript

### Synchronous JavaScript

Code executes line by line. Each operation waits for the previous operation to finish.

```js
console.log("First");
console.log("Second");
console.log("Third");

// Output:
// First
// Second
// Third
```

### Asynchronous JavaScript

An operation can start and allow other code to execute without waiting for that operation to finish.

```js
console.log("First");

setTimeout(() => {
  console.log("Second");
}, 1000);

console.log("Third");

// Output:
// First
// Third
// Second
```

**Important:** JavaScript is single-threaded, but asynchronous operations are coordinated using the runtime environment, callbacks, Promises and the event loop.

## 2. Callbacks

A callback is a function passed as an argument to another function and executed later or at a specific point.

```js
function greet(name, callback) {
  console.log("Hello " + name);

  callback();
}

function sayBye() {
  console.log("Goodbye");
}

greet("John", sayBye);

// Output:
// Hello John
// Goodbye
```

### Asynchronous callback example

```js
console.log("Start");

setTimeout(() => {
  console.log("Callback executed");
}, 1000);

console.log("End");

// Output:
// Start
// End
// Callback executed
```

**Important points:**
- Callbacks can be synchronous or asynchronous.
- They are commonly used in event handling and asynchronous operations.
- They allow one function to control what happens after another operation.

**Real-world example:** An API request can execute a callback after receiving its response.

## 3. Callback Hell

Callback hell happens when multiple nested callbacks make code difficult to read and maintain.

```js
getUser(function(user) {
  getOrders(user.id, function(orders) {
    getPayment(orders[0].id, function(payment) {
      console.log(payment);
    });
  });
});
```

Problems:
- Difficult to read.
- Difficult to debug.
- Error handling becomes complicated.
- Code becomes deeply nested.

**Solution:** Promises and async/await.

## 4. Promises

A Promise is an object representing the eventual completion or failure of an asynchronous operation.

It allows us to handle asynchronous results more cleanly.

### Creating a Promise

```js
const promise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Operation successful");
  } else {
    reject("Operation failed");
  }
});

promise.then(result => {
  console.log(result);
});

// Output:
// Operation successful
```

### Consuming a Promise

Three commonly used methods:

**then()** – Executes when the Promise is fulfilled.

**catch()** – Handles rejection.

**finally()** – Executes when the Promise settles, regardless of success or failure.

```js
const promise = new Promise((resolve, reject) => {
  resolve("Data received");
});

promise
  .then(result => {
    console.log(result);
  })
  .catch(error => {
    console.log(error);
  })
  .finally(() => {
    console.log("Completed");
  });

// Output:
// Data received
// Completed
```

## 5. Promise Chaining

Promise chaining allows us to execute asynchronous operations sequentially.

The value returned from one `.then()` becomes the input to the next `.then()`.

```js
Promise.resolve(10)
  .then(num => {
    return num * 2;
  })
  .then(num => {
    return num + 5;
  })
  .then(result => {
    console.log(result);
  });

// Output:
// 25
```

### Important points

- Every `.then()` returns a new Promise.
- Returning a normal value fulfills the next Promise with that value.
- Returning another Promise makes the chain wait for it.
- Throwing an error rejects the next Promise.

Example:

```js
Promise.resolve(10)
  .then(num => num * 2)
  .then(num => {
    throw new Error("Something went wrong");
  })
  .catch(error => {
    console.log(error.message);
  });

// Output:
// Something went wrong
```

## 6. Promise States

A Promise has three states:

| State | Meaning |
|---|---|
| Pending | Initial state; operation is not settled |
| Fulfilled | Operation completed successfully |
| Rejected | Operation failed |

Once a Promise is fulfilled or rejected, it is settled and cannot change its state again.

```js
const promise = new Promise((resolve, reject) => {
  resolve("Success");
  reject("Failure");
});

promise.then(result => console.log(result));

// Output:
// Success
```

The second call is ignored because the Promise has already been fulfilled.

**Important:** A Promise is settled when it is either fulfilled or rejected.

## 7. async and await

`async` and `await` provide a cleaner way to work with Promises.

### async

An `async` function always returns a Promise.

```js
async function greet() {
  return "Hello";
}

greet().then(result => {
  console.log(result);
});

// Output:
// Hello
```

Even though we return a normal string, JavaScript wraps it in a fulfilled Promise.

### await

`await` pauses execution inside the async function until the Promise settles.

```js
function getData() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Data received");
    }, 1000);
  });
}

async function fetchData() {
  console.log("Start");

  const result = await getData();

  console.log(result);
  console.log("End");
}

fetchData();

// Output:
// Start
// Data received
// End
```

**Important points:**
- `await` is generally used inside async functions.
- At the top level, it is also supported in JavaScript modules.
- Awaiting a fulfilled Promise gives its resolved value.
- Awaiting a rejected Promise throws the rejection reason.
- `await` pauses the async function, not the entire JavaScript thread.

### Sequential vs Parallel execution

**Sequential execution:**

Each operation waits for the previous one.

```js
async function getData() {
  const user = await getUser();
  const orders = await getOrders();

  return { user, orders };
}
```

**Parallel execution:**

Start both operations before waiting for their results.

```js
async function getData() {
  const [user, orders] = await Promise.all([
    getUser(),
    getOrders()
  ]);

  return { user, orders };
}
```

**Interview point:** Use sequential execution when operations depend on each other. Use `Promise.all()` when independent operations can run concurrently.

## 8. Error Handling

### Using catch()

```js
const promise = Promise.reject("Something failed");

promise.catch(error => {
  console.log(error);
});

// Output:
// Something failed
```

### Using try/catch with async/await

```js
async function fetchData() {
  try {
    const result = await Promise.reject("API failed");

    console.log(result);
  } catch (error) {
    console.log(error);
  } finally {
    console.log("Request completed");
  }
}

fetchData();

// Output:
// API failed
// Request completed
```

**Important points:**
- `try` contains code that might throw an error.
- `catch` handles the error.
- `finally` executes whether the operation succeeds or fails.
- A rejected Promise awaited inside `try` can be handled by `catch`.

## 9. Promise vs async/await

| Promise | async/await |
|---|---|
| Uses then/catch/finally | Uses async/await |
| Supports chaining | Looks like synchronous code |
| Can become nested | Usually easier to read |
| Error handling with catch | Error handling with try/catch |

**Important:** async/await is built on Promises. It does not replace Promises.

---

## 10. Important Interview Questions

**Q1. What is asynchronous JavaScript?**

It allows operations to complete later without blocking the execution of other JavaScript code.

**Q2. What is a callback?**

A function passed as an argument to another function.

**Q3. What is callback hell?**

Deeply nested callbacks that make code difficult to maintain.

**Q4. What is a Promise?**

An object representing the eventual success or failure of an asynchronous operation.

**Q5. What are the three Promise states?**

Pending, fulfilled and rejected.

**Q6. Can a Promise change its state after being fulfilled?**

No. A settled Promise cannot change its state again.

**Q7. What does async return?**

An async function always returns a Promise.

**Q8. What does await do?**

It pauses the execution of the surrounding async function until the awaited Promise settles.

**Q9. Does await block the main thread?**

No. It suspends the async function while other JavaScript work can continue.

**Q10. Difference between Promise and async/await?**

async/await is cleaner syntax for consuming Promises.

**Q11. Can we use await without async?**

Generally, no inside ordinary functions. Top-level await is supported in JavaScript modules.

**Q12. What happens if an async function throws an error?**

Its returned Promise becomes rejected.

**Q13. Can we use multiple await statements?**

Yes. They execute sequentially unless operations are started separately.

**Q14. What is Promise chaining?**

Returning values or Promises from `.then()` callbacks to execute asynchronous operations in sequence.

**Q15. Why use Promise.all() with async/await?**

To wait for multiple independent Promises concurrently instead of awaiting each one sequentially.

---

## 11. Output-Based Practice

Predict the output before running the code.

### Q1. Callback execution

```js
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");
```

### Q2. Promise execution

```js
console.log("Start");

Promise.resolve("Promise")
  .then(result => console.log(result));

console.log("End");
```

### Q3. Promise chaining

```js
Promise.resolve(5)
  .then(num => num * 2)
  .then(num => num + 10)
  .then(result => console.log(result));
```

### Q4. Promise rejection

```js
Promise.reject("Error")
  .catch(error => {
    console.log(error);
    return "Recovered";
  })
  .then(result => {
    console.log(result);
  });
```

### Q5. async return

```js
async function test() {
  return 100;
}

console.log(test());
```

### Q6. await execution

```js
async function test() {
  console.log("A");

  await Promise.resolve();

  console.log("B");
}

console.log("Start");

test();

console.log("End");
```

### Q7. try/catch

```js
async function test() {
  try {
    await Promise.reject("Failed");
    console.log("Success");
  } catch (error) {
    console.log(error);
  }

  console.log("Completed");
}

test();
```

### Q8. Promise state

```js
const promise = new Promise((resolve, reject) => {
  resolve("First");
  resolve("Second");
});

promise.then(result => console.log(result));
```

### Q9. Async function error

```js
async function test() {
  throw new Error("Failed");
}

test().catch(error => {
  console.log(error.message);
});
```

### Q10. Sequential execution

```js
async function test() {
  console.log(1);

  await Promise.resolve();

  console.log(2);

  await Promise.resolve();

  console.log(3);
}

test();

console.log(4);
```

---

## Revision Target

Make sure you understand:

- Callback vs Promise.
- Callback hell and its solution.
- Promise states and chaining.
- then(), catch(), finally().
- async and await.
- try/catch error handling.
- Sequential vs parallel asynchronous execution.
- Why await does not block the main thread.

**Important:** Event Loop, Microtasks, Macrotasks and execution order are covered separately in Topic 13.