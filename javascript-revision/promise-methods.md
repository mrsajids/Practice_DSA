# JavaScript – Topic 14: Promise APIs

## 📌 Topic Navigation

1. [Promise.all()](#1-promiseall)
2. [Promise.allSettled()](#2-promiseallsettled)
3. [Promise.race()](#3-promiserace)
4. [Promise.any()](#4-promiseany)
5. [Comparison of All Four Methods](#5-comparison-of-all-four-methods)
6. [Real-World Examples](#6-real-world-examples)
7. [Important Interview Questions](#7-important-interview-questions)
8. [Output-Based Practice](#8-output-based-practice)

---

## 1. Promise.all()

`Promise.all()` executes multiple Promises concurrently and waits for all of them to fulfill.

**Important behavior:**
- Resolves when all Promises fulfill.
- Rejects immediately when any input Promise rejects.
- Returns results in the same order as the input Promises, not completion order.
- Does not cancel other running operations when one rejects.

### Example

```js
const p1 = Promise.resolve("User");
const p2 = Promise.resolve("Products");
const p3 = Promise.resolve("Orders");

Promise.all([p1, p2, p3])
  .then(result => {
    console.log(result);
  });

// Output:
// ["User", "Products", "Orders"]
```

### When one Promise rejects

```js
const p1 = Promise.resolve("Success 1");
const p2 = Promise.reject("Failed");
const p3 = Promise.resolve("Success 3");

Promise.all([p1, p2, p3])
  .then(result => console.log(result))
  .catch(error => console.log(error));

// Output:
// Failed
```

**Interview use case:** Fetch independent API data together when all results are required.

```js
const [users, products, orders] = await Promise.all([
  fetchUsers(),
  fetchProducts(),
  fetchOrders()
]);
```

## 2. Promise.allSettled()

`Promise.allSettled()` waits until every input Promise has settled, whether fulfilled or rejected.

**Important behavior:**
- Never rejects because an input Promise rejects.
- Waits for all input Promises to settle.
- Returns an array of result objects.
- Preserves the original input order.

### Example

```js
const p1 = Promise.resolve("Success");
const p2 = Promise.reject("Failed");
const p3 = Promise.resolve("Completed");

Promise.allSettled([p1, p2, p3])
  .then(result => {
    console.log(result);
  });
```

**Output:**

```js
[
  { status: "fulfilled", value: "Success" },
  { status: "rejected", reason: "Failed" },
  { status: "fulfilled", value: "Completed" }
]
```

### Accessing individual results

```js
Promise.allSettled([
  Promise.resolve(100),
  Promise.reject("Error")
]).then(results => {
  results.forEach(result => {
    if (result.status === "fulfilled") {
      console.log(result.value);
    } else {
      console.log(result.reason);
    }
  });
});

// Output:
// 100
// Error
```

**Interview use case:** When loading multiple independent resources and you want successful results even if some requests fail.

## 3. Promise.race()

`Promise.race()` settles with the result of the first input Promise that settles.

**Important behavior:**
- First fulfilled Promise → race fulfills.
- First rejected Promise → race rejects.
- Does not wait for all Promises.
- Does not cancel the remaining operations.

### Example

```js
const p1 = new Promise(resolve => {
  setTimeout(() => resolve("First"), 1000);
});

const p2 = new Promise(resolve => {
  setTimeout(() => resolve("Second"), 500);
});

Promise.race([p1, p2])
  .then(result => console.log(result));

// Output after approximately 500ms:
// Second
```

### Race with rejection

```js
const p1 = new Promise(resolve => {
  setTimeout(() => resolve("Success"), 1000);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => reject("Failed"), 500);
});

Promise.race([p1, p2])
  .then(result => console.log(result))
  .catch(error => console.log(error));

// Output after approximately 500ms:
// Failed
```

**Interview use case:** Implementing a timeout by racing an API Promise against a timer Promise.

```js
function timeout(ms) {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), ms);
  });
}

async function fetchData() {
  try {
    const result = await Promise.race([
      fetch("/api/users"),
      timeout(3000)
    ]);

    console.log(result);
  } catch (error) {
    console.log(error.message);
  }
}
```

Note: This rejects the waiting operation but does not cancel the underlying fetch. Use `AbortController` if you need to cancel the request.

## 4. Promise.any()

`Promise.any()` fulfills as soon as the first input Promise fulfills.

**Important behavior:**
- First fulfilled Promise wins.
- Ignores rejected Promises while waiting for a fulfillment.
- Rejects with an `AggregateError` only when all input Promises reject.
- Does not cancel remaining operations.

### Example

```js
const p1 = Promise.reject("Error 1");
const p2 = Promise.resolve("Success");
const p3 = Promise.reject("Error 3");

Promise.any([p1, p2, p3])
  .then(result => console.log(result));

// Output:
// Success
```

### When all Promises reject

```js
Promise.any([
  Promise.reject("Error 1"),
  Promise.reject("Error 2")
])
  .catch(error => {
    console.log(error instanceof AggregateError);
    console.log(error.errors);
  });

// Output:
// true
// ["Error 1", "Error 2"]
```

**Interview use case:** Trying multiple servers or data sources and accepting the first successful response.

## 5. Comparison of All Four Methods

This is the most important interview table.

| Feature | all() | allSettled() | race() | any() |
|---|---|---|---|---|
| Waits for all to settle | No | Yes | No | No |
| First fulfillment | No | No | Maybe | Yes |
| First rejection | Rejects | Records it | Maybe | Ignores it |
| Rejects if one fails | Yes | No | If first settled is rejection | No |
| Rejects if all fail | Yes | No | Yes | Yes |
| Main purpose | All must succeed | Get every outcome | First settled | First success |

### Easy way to remember

- `all()` → All must succeed.
- `allSettled()` → Get all results.
- `race()` → First settled wins.
- `any()` → First successful wins.

## 6. Real-World Examples

### Example 1: Dashboard API calls

You need users, products and orders to display a dashboard.

Use `Promise.all()` if all three are required.

```js
const [users, products, orders] = await Promise.all([
  fetchUsers(),
  fetchProducts(),
  fetchOrders()
]);
```

### Example 2: Multiple independent requests

You want to show whichever data loads successfully.

Use `Promise.allSettled()`.

```js
const results = await Promise.allSettled([
  fetchUsers(),
  fetchProducts(),
  fetchOrders()
]);

const successfulResults = results
  .filter(item => item.status === "fulfilled")
  .map(item => item.value);
```

### Example 3: API timeout

You want to stop waiting after a certain duration.

Use `Promise.race()` with a timeout Promise.

### Example 4: Multiple server endpoints

You want the first successful response from multiple sources.

Use `Promise.any()`.

---

## 7. Important Interview Questions

**Q1. Difference between Promise.all() and Promise.allSettled()?**

`Promise.all()` rejects when any input Promise rejects. `Promise.allSettled()` waits for all results, including failures.

**Q2. Difference between Promise.race() and Promise.any()?**

`race()` returns the first settled result, whether fulfilled or rejected. `any()` returns the first fulfilled result.

**Q3. Does Promise.all() execute Promises sequentially?**

No. It observes the input Promises concurrently. Operations generally start when their Promises are created.

**Q4. Does Promise.race() cancel remaining Promises?**

No. Other operations continue unless explicitly cancelled.

**Q5. What happens if all Promises passed to Promise.any() reject?**

It rejects with an `AggregateError`.

**Q6. Does Promise.allSettled() reject if one Promise fails?**

No. It returns the status and rejection reason for every input Promise.

**Q7. Do Promise.all() results follow completion order?**

No. Results follow input order.

**Q8. What happens when an empty array is passed?**

- `Promise.all([])` → fulfills with `[]`.
- `Promise.allSettled([])` → fulfills with `[]`.
- `Promise.race([])` → remains pending forever.
- `Promise.any([])` → rejects with `AggregateError`.

**Q9. Can we pass normal values instead of Promises?**

Yes. Promise methods accept values and treat them like fulfilled Promises.

**Q10. Which method is suitable when all API calls are independent but partial success is acceptable?**

`Promise.allSettled()`.

---

## 8. Output-Based Practice

Predict the output without executing the code.

### Q1. Promise.all()

```js
Promise.all([
  Promise.resolve(10),
  Promise.resolve(20),
  Promise.resolve(30)
]).then(result => console.log(result));
```

### Q2. Promise.all() rejection

```js
Promise.all([
  Promise.resolve("A"),
  Promise.reject("B"),
  Promise.resolve("C")
])
.then(result => console.log(result))
.catch(error => console.log(error));
```

### Q3. Promise.allSettled()

```js
Promise.allSettled([
  Promise.resolve(100),
  Promise.reject("Error"),
  Promise.resolve(300)
]).then(results => {
  console.log(results.map(item => item.status));
});
```

### Q4. Promise.race()

```js
const p1 = new Promise(resolve => {
  setTimeout(() => resolve("A"), 1000);
});

const p2 = new Promise(resolve => {
  setTimeout(() => resolve("B"), 500);
});

Promise.race([p1, p2])
  .then(result => console.log(result));
```

### Q5. Promise.any()

```js
Promise.any([
  Promise.reject("A"),
  Promise.resolve("B"),
  Promise.resolve("C")
]).then(result => console.log(result));
```

### Q6. Promise.race() with rejection

```js
Promise.race([
  Promise.reject("Failed"),
  Promise.resolve("Success")
])
.then(result => console.log(result))
.catch(error => console.log(error));
```

### Q7. Promise.any() with all rejected

```js
Promise.any([
  Promise.reject("Error 1"),
  Promise.reject("Error 2")
])
.catch(error => {
  console.log(error instanceof AggregateError);
  console.log(error.errors.length);
});
```

### Q8. Input order vs completion order

```js
const p1 = new Promise(resolve => {
  setTimeout(() => resolve("First"), 1000);
});

const p2 = new Promise(resolve => {
  setTimeout(() => resolve("Second"), 100);
});

Promise.all([p1, p2])
  .then(result => console.log(result));
```

### Q9. Normal values

```js
Promise.all([
  10,
  Promise.resolve(20),
  30
]).then(result => console.log(result));
```

### Q10. Mixed Promise APIs

```js
const p1 = Promise.reject("Error");
const p2 = Promise.resolve("Success");

Promise.any([p1, p2])
  .then(result => {
    console.log("Any:", result);
  });

Promise.allSettled([p1, p2])
  .then(result => {
    console.log("Settled:", result.map(item => item.status));
  });
```

---

## Revision Target

Make sure you can confidently explain:

- Promise.all()
- Promise.allSettled()
- Promise.race()
- Promise.any()
- First settled vs first fulfilled.
- Fail-fast behavior.
- AggregateError.
- Real-world use cases.
- Input order vs completion order.