# JavaScript – Topic 10: Advanced Objects

## 📌 Topic Navigation

1. [Object.keys()](#1-objectkeys)
2. [Object.values()](#2-objectvalues)
3. [Object.entries()](#3-objectentries)
4. [Object.freeze()](#4-objectfreeze)
5. [Object.seal()](#5-objectseal)
6. [freeze() vs seal()](#6-freeze-vs-seal)
7. [Important Interview Questions](#7-important-interview-questions)
8. [Output-Based Practice](#8-output-based-practice)

---

## 1. Object.keys()

Returns an array containing all enumerable own property names (keys) of an object.

```js
const user = {
  name: "John",
  age: 25,
  city: "Pune"
};

console.log(Object.keys(user));

// ["name", "age", "city"]
```

**Use case:** Get all object keys or dynamically iterate over properties.

```js
Object.keys(user).forEach(key => {
  console.log(key);
});
```

## 2. Object.values()

Returns an array containing all enumerable own property values.

```js
const user = {
  name: "John",
  age: 25,
  city: "Pune"
};

console.log(Object.values(user));

// ["John", 25, "Pune"]
```

## 3. Object.entries()

Returns an array of key-value pairs.

```js
const user = {
  name: "John",
  age: 25
};

console.log(Object.entries(user));

// [["name", "John"], ["age", 25]]
```

**Practical use case:**

```js
const user = {
  name: "John",
  age: 25
};

for (const [key, value] of Object.entries(user)) {
  console.log(key, value);
}

// name John
// age 25
```

**Comparison:**

| Method | Returns |
|---|---|
| Object.keys() | Array of keys |
| Object.values() | Array of values |
| Object.entries() | Array of key-value pairs |

## 4. Object.freeze()

Prevents modifications to an object.

After freezing:
- Cannot add new properties.
- Cannot delete existing properties.
- Cannot modify existing property values.
- Cannot reconfigure properties.

```js
const user = {
  name: "John",
  age: 25
};

Object.freeze(user);

user.name = "Sam";
user.city = "Pune";
delete user.age;

console.log(user);

// { name: "John", age: 25 }
```

**Important:** `Object.freeze()` is shallow, not deep.

```js
const user = {
  name: "John",
  address: {
    city: "Pune"
  }
};

Object.freeze(user);

user.address.city = "Mumbai";

console.log(user.address.city);
// Mumbai
```

Why? Because the nested `address` object is not frozen.

## 5. Object.seal()

Prevents adding or deleting properties, but allows modifying existing property values.

```js
const user = {
  name: "John",
  age: 25
};

Object.seal(user);

user.name = "Sam";  // Allowed
user.city = "Pune"; // Not allowed
delete user.age;    // Not allowed

console.log(user);

// { name: "Sam", age: 25 }
```

**Important:**
- Cannot add properties.
- Cannot delete properties.
- Can modify existing writable properties.
- Cannot reconfigure properties.

## 6. freeze() vs seal()

| Feature | freeze() | seal() |
|---|---|---|
| Add properties | No | No |
| Delete properties | No | No |
| Modify existing values | No | Yes |
| Reconfigure properties | No | No |
| Shallow operation | Yes | Yes |

**Easy interview explanation:**

- `freeze()` makes an object immutable at the top level.
- `seal()` allows updating existing properties but prevents adding or deleting properties.

Additional methods:

```js
const user = { name: "John" };

console.log(Object.isFrozen(user)); // false
console.log(Object.isSealed(user)); // false
```

These methods check whether an object is frozen or sealed.

## 7. Important Interview Questions

**Q1. What is the difference between Object.keys(), values() and entries()?**

They return keys, values and key-value pairs respectively.

**Q2. Does Object.freeze() perform deep freezing?**

No. It performs shallow freezing.

**Q3. Can we modify nested properties of a frozen object?**

Yes, unless the nested object is also frozen.

**Q4. Can we add a property to a sealed object?**

No.

**Q5. Can we update an existing property of a sealed object?**

Yes, if that property is writable.

**Q6. Is Object.freeze() the same as const?**

No.

- `const` prevents reassignment of the variable.
- `Object.freeze()` prevents changes to the object's own properties.

```js
const user = { name: "John" };

user.name = "Sam"; // Allowed

Object.freeze(user);

user.name = "Alex"; // Not allowed
```

## 8. Output-Based Practice

Try predicting the output.

### Q1. Object.keys()

```js
const obj = {
  a: 10,
  b: 20,
  c: 30
};

console.log(Object.keys(obj).length);
```

### Q2. Object.values()

```js
const obj = {
  x: 5,
  y: 10,
  z: 15
};

console.log(Object.values(obj).map(v => v * 2));
```

### Q3. Object.entries()

```js
const obj = {
  name: "John",
  age: 25
};

console.log(Object.entries(obj)[0]);
```

### Q4. Object.freeze()

```js
const user = {
  name: "John"
};

Object.freeze(user);

user.name = "Sam";

console.log(user.name);
```

### Q5. Nested freeze

```js
const obj = {
  a: 10,
  nested: {
    b: 20
  }
};

Object.freeze(obj);

obj.nested.b = 50;

console.log(obj.nested.b);
```

### Q6. Object.seal()

```js
const user = {
  name: "John",
  age: 25
};

Object.seal(user);

user.age = 30;
delete user.name;

console.log(user);
```

### Q7. const vs freeze

```js
const obj = {
  value: 10
};

obj.value = 20;

console.log(obj.value);

obj = { value: 30 };
```

### Q8. Combined methods

```js
const obj = {
  a: 1,
  b: 2,
  c: 3
};

const result = Object.entries(obj)
  .filter(([key, value]) => value > 1)
  .map(([key, value]) => key);

console.log(result);
```

---

**Revision target:** Understand the three object utility methods, shallow freezing, sealing, and the difference between `const`, `freeze()` and `seal()`.