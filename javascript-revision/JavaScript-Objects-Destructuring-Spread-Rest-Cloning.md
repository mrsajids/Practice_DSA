# JavaScript – Objects, Destructuring, Spread, Rest & Cloning

## Topic Navigation

- [1. Object Basics and Methods](#1-object-basics-and-methods)
- [2. Destructuring](#2-destructuring)
- [3. Spread Operator](#3-spread-operator)
- [4. Rest Parameters](#4-rest-parameters)
- [5. Shallow vs Deep Cloning](#5-shallow-vs-deep-cloning)
- [6. Interview Questions](#6-interview-questions)
- [7. Output-Based Practice](#7-output-based-practice)

---

# 1. Object Basics and Methods

Objects store data in **key-value pairs**.

```javascript
const user = {
  name: "Alex",
  age: 25,
  greet() {
    return `Hello ${this.name}`;
  }
};

console.log(user.name);    // Alex
console.log(user.greet()); // Hello Alex
```

**Important operations:**

```javascript
user.city = "Pune"; // Add
user.age = 26;      // Update
delete user.city;   // Delete
user["name"];       // Bracket notation
```

# 2. Destructuring

Extract values from objects or arrays into variables.

**Object destructuring**

```javascript
const user = { name: "Alex", age: 25 };
const { name, age } = user;
```

**Rename and default value**

```javascript
const { name: userName, city = "Pune" } = user;
```

**Nested destructuring**

```javascript
const employee = {
  address: { city: "Pune" }
};

const { address: { city } } = employee;
```

**Array destructuring**

```javascript
const numbers = [10, 20, 30];
const [first, second] = numbers;
```

# 3. Spread Operator (`...`)

Spread expands elements or properties.

```javascript
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4];

const user = { name: "Alex" };
const details = { age: 25 };

const result = { ...user, ...details };
```

**Duplicate keys:** Later properties override earlier ones.

```javascript
const result = { age: 20, ...{ age: 25 } };
console.log(result.age); // 25
```

# 4. Rest Parameters (`...`)

Rest collects multiple values into an array.

```javascript
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3)); // 6
```

**Object rest**

```javascript
const user = { name: "Alex", age: 25, city: "Pune" };

const { name, ...details } = user;

console.log(details); // { age: 25, city: "Pune" }
```

| Spread         | Rest            |
| -------------- | --------------- |
| Expands values | Collects values |
| `[...arr]`     | `(...args)`     |

# 5. Shallow vs Deep Cloning

**Shallow copy:** Nested objects remain shared.

```javascript
const original = {
  name: "Alex",
  address: { city: "Pune" }
};

const copy = { ...original };
copy.address.city = "Mumbai";

console.log(original.address.city); // Mumbai
```

**Deep copy:** Nested objects are independently copied.

```javascript
const original = {
  name: "Alex",
  address: { city: "Pune" }
};

const copy = structuredClone(original);
copy.address.city = "Mumbai";

console.log(original.address.city); // Pune
```

**Remember:**

- Spread creates a shallow copy.
- `structuredClone()` supports deep cloning of many JavaScript values.
- JSON cloning has limitations with functions, `undefined`, dates and other values.

## **5. Shallow vs Deep Cloning**

**Shallow copy:** Nested objects remain shared.

**Ways to create a shallow copy:**

1. Spread operator (`...`)
2. `Object.assign()`

```
const original = {
  name: "Alex",
  address: { city: "Pune" }
};

// Way 1: Spread operator
const copy1 = { ...original };

// Way 2: Object.assign()
const copy2 = Object.assign({}, original);

copy1.address.city = "Mumbai";

console.log(original.address.city); // Mumbai
```

**Deep copy:** Nested objects are independently copied.

**Ways to create a deep copy:**

1. `structuredClone()`
2. `JSON.parse(JSON.stringify())`
3. Lodash `_.cloneDeep()`

```
const original = {
  name: "Alex",
  address: { city: "Pune" }
};

// Way 1: structuredClone()
const copy1 = structuredClone(original);

// Way 2: JSON methods
const copy2 = JSON.parse(JSON.stringify(original));

// Way 3: Lodash
const copy3 = _.cloneDeep(original);

copy1.address.city = "Mumbai";

console.log(original.address.city); // Pune
```

**Remember:**

- Spread (`...`) creates a shallow copy.
- `Object.assign()` creates a shallow copy.
- `structuredClone()` supports deep cloning of many JavaScript values.
- JSON cloning has limitations with functions, `undefined`, dates and circular references.
- Lodash `_.cloneDeep()` is a third-party deep cloning utility.

# 6. Interview Questions

1. What is object destructuring?
2. Difference between spread and rest?
3. What happens when duplicate keys exist during object spreading?
4. What is shallow copying?
5. How do you deep clone an object?
6. Does `const` make an object immutable?

**Important:** `const` prevents reassignment, not property modification.

# 7. Output-Based Practice

**Question 1**

```javascript
const user = { name: "Alex", age: 25 };
const { name, ...rest } = user;

console.log(rest);
```

**Answer:**

```javascript
{ age: 25 }
```

**Question 2**

```javascript
const obj1 = { value: 10 };
const obj2 = { ...obj1, value: 20 };

console.log(obj2.value);
```

**Answer:**

```javascript
20
```

**Question 3**

```javascript
const original = { nested: { count: 1 } };
const copy = { ...original };

copy.nested.count = 5;

console.log(original.nested.count);
```

**Answer:**

```javascript
5
```

**Why?** Spread creates a shallow copy. Both objects still reference the same nested object.