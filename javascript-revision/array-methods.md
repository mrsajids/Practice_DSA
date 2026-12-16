# JavaScript – Topic 9: Arrays & Array Methods

## 📌 Topic Navigation

1. [Array Fundamentals](#1-array-fundamentals)
2. [map()](#2-map)
3. [filter()](#3-filter)
4. [reduce()](#4-reduce)
5. [find() and findIndex()](#5-find-and-findindex)
6. [some() and every()](#6-some-and-every)
7. [sort()](#7-sort)
8. [flat() and flatMap()](#8-flat-and-flatmap)
9. [Mutating vs Non-Mutating Methods](#9-mutating-vs-non-mutating-methods)
10. [Important Interview Questions](#10-important-interview-questions)
11. [Output-Based Practice](#11-output-based-practice)

---

## 1. Array Fundamentals

An array is a data structure used to store multiple values in a single variable.

```js
const numbers = [10, 20, 30, 40];

console.log(numbers[0]);    // 10
console.log(numbers.length); // 4
```

**Important points:**
- Arrays use zero-based indexing.
- Arrays can contain different data types.
- Arrays are objects in JavaScript.
- Arrays are dynamic in size.

```js
console.log(typeof []);          // "object"
console.log(Array.isArray([]));  // true
```

## 2. map()

`map()` creates a new array by transforming every element.

```js
const numbers = [1, 2, 3, 4];

const result = numbers.map(num => num * 2);

console.log(result); // [2, 4, 6, 8]
```

**Important points:**
- Returns a new array.
- Does not modify the original array.
- Executes callback for every element.
- Returned array has the same length as the original.

**Interview use case:** Transform API response data before displaying it in React.

```js
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Sam" }
];

const names = users.map(user => user.name);

console.log(names); // ["John", "Sam"]
```

## 3. filter()

`filter()` creates a new array containing elements that satisfy a condition.

```js
const numbers = [1, 2, 3, 4, 5];

const result = numbers.filter(num => num > 2);

console.log(result); // [3, 4, 5]
```

**Important points:**
- Returns a new array.
- Does not modify the original array.
- Can return an empty array.
- Returned array length can be smaller than the original.

**Interview use case:** Filter active users or products by category.

```js
const users = [
  { name: "John", active: true },
  { name: "Sam", active: false },
  { name: "Alex", active: true }
];

const activeUsers = users.filter(user => user.active);

console.log(activeUsers);
// [{ name: "John", active: true },
//  { name: "Alex", active: true }]
```

## 4. reduce()

`reduce()` reduces an array into a single accumulated value.

Syntax:

```js
array.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, initialValue);
```

Example:

```js
const numbers = [1, 2, 3, 4];

const total = numbers.reduce((acc, curr) => {
  return acc + curr;
}, 0);

console.log(total); // 10
```

**How it works:**

| Iteration | Accumulator | Current | Result |
|---|---:|---:|---:|
| 1 | 0 | 1 | 1 |
| 2 | 1 | 2 | 3 |
| 3 | 3 | 3 | 6 |
| 4 | 6 | 4 | 10 |

**Important points:**
- Returns a single accumulated result.
- Initial value is optional but recommended.
- Can return numbers, strings, objects or arrays.
- Useful for calculations and grouping data.

**Interview use case: Calculate total price.**

```js
const cart = [
  { price: 100 },
  { price: 200 },
  { price: 300 }
];

const total = cart.reduce(
  (acc, item) => acc + item.price,
  0
);

console.log(total); // 600
```

## 5. find() and findIndex()

### find()

Returns the first element that satisfies the condition.

```js
const numbers = [10, 20, 30, 40];

const result = numbers.find(num => num > 20);

console.log(result); // 30
```

If no element matches, returns `undefined`.

### findIndex()

Returns the index of the first matching element.

```js
const numbers = [10, 20, 30, 40];

const result = numbers.findIndex(num => num > 20);

console.log(result); // 2
```

If no element matches, returns `-1`.

**Difference:**

| find() | findIndex() |
|---|---|
| Returns element | Returns index |
| No match → undefined | No match → -1 |

## 6. some() and every()

### some()

Checks whether at least one element satisfies the condition.

Returns a boolean.

```js
const numbers = [1, 2, 3, 4];

console.log(numbers.some(num => num > 3));
// true
```

### every()

Checks whether all elements satisfy the condition.

Returns a boolean.

```js
const numbers = [2, 4, 6, 8];

console.log(numbers.every(num => num % 2 === 0));
// true
```

**Difference:**

| some() | every() |
|---|---|
| At least one matches | All must match |
| Returns boolean | Returns boolean |

## 7. sort()

`sort()` sorts array elements in place and modifies the original array.

**Default sorting is based on string comparison.**

```js
const numbers = [1, 20, 3, 100];

numbers.sort();

console.log(numbers);
// [1, 100, 20, 3]
```

Why? Because default sorting compares values as strings.

### Numeric ascending order

```js
const numbers = [40, 5, 100, 25];

numbers.sort((a, b) => a - b);

console.log(numbers);
// [5, 25, 40, 100]
```

### Numeric descending order

```js
const numbers = [40, 5, 100, 25];

numbers.sort((a, b) => b - a);

console.log(numbers);
// [100, 40, 25, 5]
```

**Important:**
- `a - b` → ascending.
- `b - a` → descending.
- `sort()` mutates the original array.
- Use `toSorted()` when you need a sorted copy without mutating the original (modern JavaScript).

## 8. flat() and flatMap()

### flat()

Flattens nested arrays.

```js
const numbers = [1, [2, 3], [4, [5]]];

console.log(numbers.flat());
// [1, 2, 3, 4, [5]]

console.log(numbers.flat(2));
// [1, 2, 3, 4, 5]
```

Default flattening depth is 1.

### flatMap()

Performs mapping and then flattens the result by one level.

```js
const numbers = [1, 2, 3];

const result = numbers.flatMap(num => [num, num * 2]);

console.log(result);
// [1, 2, 2, 4, 3, 6]
```

## 9. Mutating vs Non-Mutating Methods

This is a frequently asked interview topic, especially in React.

**Mutating methods:** Modify the original array.

- push()
- pop()
- shift()
- unshift()
- splice()
- sort()
- reverse()

**Non-mutating methods:** Return a new array or another result without modifying the original array.

- map()
- filter()
- reduce()
- slice()
- concat()
- find()
- some()
- every()
- flat()

Example:

```js
const arr = [1, 2, 3];

const result = arr.map(num => num * 2);

console.log(arr);    // [1, 2, 3]
console.log(result); // [2, 4, 6]
```

**Important React interview point:**

Avoid directly mutating state arrays. Instead, create a new array using methods like `map()`, `filter()` or spread syntax.

```js
setUsers(prev => [...prev, newUser]);
```

---

## 10. Important Interview Questions

**Q1. Difference between map() and forEach()?**

- `map()` returns a new array.
- `forEach()` returns undefined.
- Use `map()` for transformation.
- Use `forEach()` for side effects.

**Q2. Difference between map() and filter()?**

- `map()` transforms every element.
- `filter()` selects elements based on a condition.

**Q3. Can reduce() return an object?**

Yes.

```js
const numbers = [1, 2, 3];

const result = numbers.reduce((acc, num) => {
  acc[num] = num * 2;
  return acc;
}, {});

console.log(result);
// { 1: 2, 2: 4, 3: 6 }
```

**Q4. Does sort() modify the original array?**

Yes. `sort()` mutates the original array.

**Q5. What happens when find() doesn't find a match?**

It returns `undefined`.

**Q6. What is the difference between slice() and splice()?**

- `slice()` returns a portion of an array without modifying the original.
- `splice()` adds, removes or replaces elements and modifies the original.

**Q7. Can map() return undefined?**

Yes. If the callback doesn't explicitly return a value, each mapped element becomes undefined.

```js
const result = [1, 2, 3].map(num => {
  num * 2;
});

console.log(result);
// [undefined, undefined, undefined]
```

---

## 11. Output-Based Practice

Try solving these without executing the code first.

### Q1. map()

```js
const arr = [1, 2, 3];

const result = arr.map(num => {
  return num + 2;
});

console.log(result);
console.log(arr);
```

### Q2. filter()

```js
const arr = [10, 15, 20, 25];

const result = arr.filter(num => num % 2 === 0);

console.log(result);
```

### Q3. reduce()

```js
const arr = [1, 2, 3, 4];

const result = arr.reduce((acc, curr) => {
  return acc * curr;
}, 1);

console.log(result);
```

### Q4. find()

```js
const arr = [5, 10, 15, 20];

console.log(arr.find(num => num > 12));
console.log(arr.findIndex(num => num > 12));
```

### Q5. some() and every()

```js
const arr = [2, 4, 6, 7];

console.log(arr.some(num => num % 2 !== 0));
console.log(arr.every(num => num % 2 === 0));
```

### Q6. sort()

```js
const arr = [100, 5, 20, 3];

console.log(arr.sort());
console.log(arr);
```

### Q7. Mutation

```js
const arr = [1, 2, 3];

const result = arr.splice(1, 1);

console.log(arr);
console.log(result);
```

### Q8. Chaining

```js
const arr = [1, 2, 3, 4, 5, 6];

const result = arr
  .filter(num => num % 2 === 0)
  .map(num => num * 10)
  .reduce((acc, curr) => acc + curr, 0);

console.log(result);
```

### Q9. Callback return

```js
const arr = [1, 2, 3];

const result = arr.map(num => {
  if (num > 1) {
    return num * 2;
  }
});

console.log(result);
```

### Q10. Empty arrays

```js
console.log([].every(num => num > 0));
console.log([].some(num => num > 0));
console.log([].reduce((acc, curr) => acc + curr, 0));
```

---

**Revision target:** Understand when to use each array method, whether it mutates the original array, and what it returns. These are the most important interview distinctions.