# JavaScript Performance Optimization

## Topic Navigation

1. [What is Performance Optimization?](#1-what-is-performance-optimization)
2. [Debouncing](#2-debouncing)
3. [Throttling](#3-throttling)
4. [Debouncing vs Throttling](#4-debouncing-vs-throttling)
5. [Memoization](#5-memoization)
6. [Debouncing in React](#6-debouncing-in-react)
7. [Throttling in React](#7-throttling-in-react)
8. [Interview Questions](#8-interview-questions)
9. [Output-Based Practice](#9-output-based-practice)

---

## 1. What is Performance Optimization?

Performance optimization means improving application speed, responsiveness, and resource usage.

Common JavaScript techniques:

- Debouncing
- Throttling
- Memoization
- Avoiding unnecessary calculations
- Reducing unnecessary DOM updates
- Efficient event handling

## 2. Debouncing

Debouncing delays function execution until a specified time has passed without another call.

If the function is called again before the timer expires, the previous timer is cancelled.

In simple words: Wait until the user stops typing, then execute the function.


### 3. Diagram

```
User typing:

J ── Ja ── Jav ── Java ── JavaScript
                         |
                         | User stops typing
                         |
                       500ms
                         |
                         ▼
                    API CALL (1)
```

**Example:** Search input.

When a user types continuously, API calls should happen only after typing stops.

```js
function debounce(callback, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  };
}

const search = debounce((value) => {
  console.log("API call:", value);
}, 500);

search("J");
search("Ja");
search("Java");
```

**Output after 500ms without another call:**

```text
API call: Java
```

**Important points:**
- Previous timer is cleared.
- Only the latest call executes after the waiting period.
- Useful for search inputs, autocomplete, and resize events.

## 3. Throttling

Throttling ensures a function executes at most once during a specified time interval.

### 3. Diagram

```text
User scrolling continuously:

Events:
1  2  3  4  5  6  7  8  9  10  11  12
|           |           |           |
▼           ▼           ▼           ▼
EXECUTE     EXECUTE     EXECUTE     EXECUTE

     500ms       500ms       500ms
```

**Example:** Scroll event.

Even if the user scrolls continuously, the handler runs at controlled intervals.

```js
function throttle(callback, delay) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      callback.apply(this, args);
    }
  };
}

const handleScroll = throttle(() => {
  console.log("Scroll handled");
}, 1000);
```

The callback executes at most once per 1000ms while calls continue.

**Important points:**
- Controls execution frequency.
- Does not wait for activity to stop.
- Useful for scroll, mouse movement, and resize handlers.

## 4. Debouncing vs Throttling

| Debouncing | Throttling |
|---|---|
| Executes after calls stop for a delay | Executes at most once per interval |
| Resets the timer on each call | Controls execution frequency |
| Useful for search inputs | Useful for scroll events |
| Waits for inactivity | Works during continuous activity |

**Interview example:**

- Search box API request → Debouncing.
- Scroll position tracking → Throttling.

## 5. Memoization

Memoization is an optimization technique that stores the result of an expensive function call and reuses it when the same input occurs again.

```js
function memoize(fn) {
  const cache = new Map();

  return function (n) {
    if (cache.has(n)) {
      console.log("From cache");
      return cache.get(n);
    }

    console.log("Calculating");

    const result = fn(n);
    cache.set(n, result);

    return result;
  };
}

function square(n) {
  return n * n;
}

const memoizedSquare = memoize(square);

console.log(memoizedSquare(5));
console.log(memoizedSquare(5));
```

**Output:**

```text
Calculating
25
From cache
25
```

**Important points:**
- Stores previous results.
- Avoids repeated calculations.
- Useful for expensive computations.
- Cache needs a suitable invalidation strategy.
- Caching every input forever can itself cause memory issues.

**React connection:**

| React API | Purpose |
|---|---|
| `React.memo` | Avoids unnecessary component re-renders when props are unchanged |
| `useMemo` | Caches a calculated value between renders |
| `useCallback` | Caches a function reference between renders |

These are related optimization tools, but they are not identical to a general-purpose memoization function.

## 6. Debouncing in React

Example using a search input:

```jsx
import { useEffect, useState } from "react";

function Search() {
  const [search, setSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search) {
        console.log("API call:", search);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search..."
    />
  );
}
```

**How it works:**

1. User types something.
2. State updates.
3. Effect schedules a timer.
4. If another character is typed, cleanup clears the previous timer.
5. API call happens after 500ms of inactivity.

**Interview point:** Cleanup prevents outdated timers from executing.

## 7. Throttling in React

A throttled event handler can limit how frequently an event triggers expensive work.

```jsx
import { useEffect } from "react";

function ScrollTracker() {
  useEffect(() => {
    let lastCall = 0;

    const handleScroll = () => {
      const now = Date.now();

      if (now - lastCall >= 1000) {
        lastCall = now;
        console.log("Scroll position:", window.scrollY);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return null;
}
```

**Important:** This is a simple leading throttle. It does not guarantee a final callback after scrolling stops.

---

## 8. Interview Questions

**Q1. What is debouncing?**

It delays function execution until no new calls happen for a specified duration.

**Q2. What is throttling?**

It limits a function to at most one execution per specified time interval.

**Q3. Difference between debouncing and throttling?**

Debouncing waits for inactivity. Throttling controls execution frequency during continuous activity.

**Q4. Where do you use debouncing?**

Search inputs, autocomplete, and API calls triggered by typing.

**Q5. Where do you use throttling?**

Scroll handlers, mouse movement, and frequently triggered resize handlers.

**Q6. What is memoization?**

Caching function results so repeated calls with the same input can reuse previous results.

**Q7. Can memoization cause memory problems?**

Yes. An unbounded cache can keep growing and retain unnecessary data.

**Q8. Difference between `useMemo` and `useCallback`?**

`useMemo` caches a calculated value. `useCallback` caches a function reference.

**Q9. Does `React.memo` prevent every re-render?**

No. It can skip a parent-prop-driven re-render when props are unchanged, but state and context changes can still cause re-renders.

---

## 9. Output-Based Practice

Try solving these before checking the answers.

**Q1.**

```js
function debounce(callback, delay) {
  let timer;

  return function () {
    clearTimeout(timer);

    timer = setTimeout(callback, delay);
  };
}

const log = debounce(() => console.log("Hello"), 500);

log();
log();
log();
```

Assuming all calls happen before the timer expires, how many times is `Hello` printed?

**Q2.**

```js
function memoize(fn) {
  const cache = {};

  return function (n) {
    if (cache[n]) {
      return cache[n];
    }

    return cache[n] = fn(n);
  };
}

const square = memoize(n => {
  console.log("Calculating");
  return n * n;
});

console.log(square(4));
console.log(square(4));
```

What is the output?

**Q3.**

```js
let count = 0;

function increment() {
  count++;
  console.log(count);
}

increment();
increment();
increment();
```

What is the output?

**Q4.**

A user types `R`, `Re`, `Rea`, `React` into a debounced search input. Each input arrives before the 500ms delay expires.

How many API calls happen after the user stops typing?

**Q5.**

A scroll handler is throttled to 1000ms. The user scrolls continuously for 5 seconds.

Can the handler execute more than five times during that period?

### Answers

1. `Hello` prints once.
2. 
   ```text
   Calculating
   16
   16
   ```
3. 
   ```text
   1
   2
   3
   ```
4. One API call, with the latest value `React`.
5. Yes, depending on the exact timing and interval boundaries. Throttling limits frequency, not the total number of executions to a fixed count.

---

## Quick Revision Summary

| Concept | Key Point | Common Use |
|---|---|---|
| Debouncing | Execute after inactivity | Search input |
| Throttling | Limit execution frequency | Scroll events |
| Memoization | Cache previous results | Expensive calculations |
| `React.memo` | Skip eligible re-renders | Component optimization |
| `useMemo` | Cache calculated values | Expensive computations |
| `useCallback` | Cache function references | Stable callbacks |

**Next Topic: Advanced JavaScript — Currying, Composition, Generators, Iterators and Symbol.**
