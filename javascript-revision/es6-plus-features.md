# JavaScript ES6+ Features

## Topic Navigation

1. [ES Modules](#1-es-modules)
2. [Named vs Default Export](#2-named-vs-default-export)
3. [Dynamic Import](#3-dynamic-import)
4. [Template Literals](#4-template-literals)
5. [Optional Chaining](#5-optional-chaining)
6. [Nullish Coalescing](#6-nullish-coalescing)
7. [Interview Questions](#7-interview-questions)
8. [Output-Based Practice](#8-output-based-practice)

---

## 1. ES Modules

ES Modules allow us to split JavaScript code into separate files and reuse functionality.

Two main keywords:

- `export` – makes variables, functions, or classes available to other files.
- `import` – brings exported functionality into another file.

**Example:**

```js
// math.js
export const add = (a, b) => a + b;

// app.js
import { add } from "./math.js";

console.log(add(10, 20));
```

**Output:**
```text
30
```

**Important points:**
- Each module has its own scope.
- Modules are automatically in strict mode.
- Modules are loaded using `import` and `export`.
- Static imports must be at the top level of a module.

## 2. Named vs Default Export

| Named Export | Default Export |
|---|---|
| Multiple exports allowed | One default export per module |
| Import using exact exported name | Import can use any local name |
| Curly braces required | Curly braces not required |

**Named export:**

```js
// utils.js
export const name = "Alex";
export const age = 25;

// app.js
import { name, age } from "./utils.js";
```

**Default export:**

```js
// user.js
export default function getUser() {
  return "Alex";
}

// app.js
import getUser from "./user.js";
```

**Rename a named import:**

```js
import { name as userName } from "./utils.js";
```

**Interview point:** A module can have multiple named exports, but only one default export.

## 3. Dynamic Import

Dynamic import loads a module when needed instead of loading it at the beginning.

It returns a Promise.

```js
async function loadModule() {
  const module = await import("./math.js");

  console.log(module.add(10, 20));
}

loadModule();
```

**Output:**
```text
30
```

**Where is it useful?**
- Lazy loading.
- Code splitting.
- Loading features only when required.
- Improving initial application loading.

**React example:**

```js
const Dashboard = React.lazy(
  () => import("./Dashboard")
);
```

## 4. Template Literals

Template literals use backticks instead of single or double quotes.

They support:
- Variable interpolation.
- Multiline strings.
- Expressions inside strings.

```js
const name = "Alex";
const age = 25;

console.log(`My name is ${name} and I am ${age}`);
```

**Output:**
```text
My name is Alex and I am 25
```

**Expression example:**

```js
console.log(`Total: ${10 + 20}`);
```

**Output:**
```text
Total: 30
```

**Multiline example:**

```js
const message = `Hello
Welcome to JavaScript`;

console.log(message);
```

## 5. Optional Chaining (`?.`)

Optional chaining safely accesses nested object properties.

If the value before `?.` is `null` or `undefined`, it returns `undefined` instead of throwing an error.

**Without optional chaining:**

```js
const user = {};

console.log(user.address.city);
```

**Output:** `TypeError`

**With optional chaining:**

```js
const user = {};

console.log(user.address?.city);
```

**Output:**
```text
undefined
```

**Nested example:**

```js
const user = {
  profile: {
    name: "Alex"
  }
};

console.log(user.profile?.name);
console.log(user.address?.city);
```

**Output:**
```text
Alex
undefined
```

**Optional function call:**

```js
const user = {};

user.getName?.();
```

This does not throw if `getName` is missing.

**Important:** Optional chaining prevents errors only for a nullish value immediately before the optional chain. It does not make every possible property access safe.

## 6. Nullish Coalescing (`??`)

The nullish coalescing operator returns the right-hand value only when the left-hand value is `null` or `undefined`.

```js
const name = null;

console.log(name ?? "Guest");
```

**Output:**
```text
Guest
```

### `||` vs `??`

| Value | `value || "Default"` | `value ?? "Default"` |
|---|---|---|
| `null` | Default | Default |
| `undefined` | Default | Default |
| `0` | Default | 0 |
| `false` | Default | false |
| `""` | Default | "" |

**Example:**

```js
const count = 0;

console.log(count || 10);
console.log(count ?? 10);
```

**Output:**
```text
10
0
```

**Interview point:**
- `||` checks falsy values.
- `??` checks only `null` and `undefined`.

**Important syntax rule:** Do not mix `??` directly with `&&` or `||` without parentheses.

```js
// Invalid
// const result = a || b ?? c;

// Valid
const result = (a || b) ?? c;
```

---

## 7. Interview Questions

**Q1. What are ES Modules?**

ES Modules allow JavaScript code to be split into reusable files using `import` and `export`.

**Q2. Difference between named and default exports?**

Named exports require matching names and curly braces when importing. Default exports can be imported using any local name without curly braces.

**Q3. What is dynamic import?**

It loads a module on demand and returns a Promise. It is useful for lazy loading and code splitting.

**Q4. What are template literals?**

Strings written using backticks that support interpolation and multiline text.

**Q5. What is optional chaining?**

It safely accesses properties or calls functions when an intermediate value might be `null` or `undefined`.

**Q6. Difference between `||` and `??`?**

`||` uses the right-hand value for any falsy left-hand value. `??` uses it only for `null` or `undefined`.

**Q7. Does optional chaining return `null` when a property is missing?**

No. It returns `undefined`.

---

## 8. Output-Based Practice

Try answering before checking the solutions.

**Q1.**

```js
const value = 0;

console.log(value || 100);
console.log(value ?? 100);
```

**Q2.**

```js
const user = {
  profile: {
    name: "John"
  }
};

console.log(user.profile?.age);
console.log(user.address?.city);
```

**Q3.**

```js
const name = "";
console.log(`Hello ${name || "Guest"}`);
console.log(`Hello ${name ?? "Guest"}`);
```

**Q4.**

```js
const user = null;

console.log(user?.name ?? "Unknown");
```

**Q5.**

```js
const count = false;

console.log(count || true);
console.log(count ?? true);
```

### Answers

1. `100`, `0`
2. `undefined`, `undefined`
3. `Hello Guest`, `Hello `
4. `Unknown`
5. `true`, `false`

---

## Quick Revision Summary

| Concept | Key Point |
|---|---|
| `import` / `export` | Reuse code across modules |
| Named export | Multiple exports; import with braces |
| Default export | One default export per module |
| Dynamic import | Loads module on demand; returns Promise |
| Template literals | Backticks and `${}` |
| `?.` | Safe property access |
| `??` | Default only for null or undefined |
| `||` | Default for any falsy value |

**Next Topic: Memory Management — Garbage Collection, Memory Leaks, WeakMap and WeakSet.**