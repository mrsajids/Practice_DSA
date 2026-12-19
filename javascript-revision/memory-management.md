# JavaScript Memory Management

## Topic Navigation

1. [Memory Management](#1-memory-management)
2. [Stack vs Heap](#2-stack-vs-heap)
3. [Garbage Collection](#3-garbage-collection)
4. [Memory Leaks](#4-memory-leaks)
5. [Common Causes of Memory Leaks](#5-common-causes-of-memory-leaks)
6. [WeakMap](#6-weakmap)
7. [WeakSet](#7-weakset)
8. [Interview Questions](#8-interview-questions)
9. [Output-Based Practice](#9-output-based-practice)

---

## 1. Memory Management

Memory management is the process of allocating, using, and freeing memory while a JavaScript program runs.

JavaScript automatically manages memory through its garbage collector.

**Basic lifecycle:**

1. Allocate memory.
2. Use allocated memory.
3. Release memory when it is no longer needed.

```js
let user = {
  name: "Alex"
};

user = null;
```

The object may now become eligible for garbage collection if nothing else references it.

## 2. Stack vs Heap

JavaScript engines use memory areas commonly described as the stack and heap.

| Stack | Heap |
|---|---|
| Stores function call frames and execution data | Stores objects and other dynamically allocated data |
| Supports function execution | Supports dynamic memory allocation |
| Automatically managed as functions return | Reclaimed by garbage collection when unreachable |

**Example:**

```js
let age = 25;

let user = {
  name: "Alex"
};
```

- `age` is a primitive value.
- `user` holds a reference to an object.
- The object is stored in dynamically allocated memory.

**Interview point:** Avoid saying that every primitive is always stored on the stack. Exact memory representation is engine-dependent.

## 3. Garbage Collection

Garbage collection automatically reclaims memory that the program can no longer reach.

Modern JavaScript engines commonly use reachability-based garbage collection, including mark-and-sweep techniques.

**Example:**

```js
let user = {
  name: "Alex"
};

user = null;
```

The object becomes eligible for garbage collection because the program no longer has a reference to it.

**Important points:**
- You cannot directly force standard JavaScript garbage collection.
- Setting a variable to `null` does not guarantee immediate memory release.
- Objects still reachable from active references cannot be collected.

## 4. Memory Leaks

A memory leak happens when memory is no longer needed by the application but remains reachable, preventing garbage collection.

**Example:**

```js
const users = [];

function addUser() {
  users.push({
    name: "Alex"
  });
}

addUser();
```

If this function keeps adding objects and the array is never cleaned up, memory usage can continuously grow.

**Solution:**

```js
users.length = 0;
```

Only clear data when it is genuinely no longer required.

## 5. Common Causes of Memory Leaks

### A. Accidental global variables

Keeping unnecessary data in global variables can retain memory for the lifetime of the application.

### B. Forgotten timers

```js
const timer = setInterval(() => {
  console.log("Running");
}, 1000);

// Clean up when no longer needed
clearInterval(timer);
```

### C. Event listeners not removed

```js
function handleClick() {
  console.log("Clicked");
}

button.addEventListener("click", handleClick);

// Cleanup
button.removeEventListener("click", handleClick);
```

### D. Unnecessary references

```js
let user = {
  name: "Alex"
};

// Release this reference when no longer needed
user = null;
```

**React interview connection:**

Always clean up subscriptions, timers, and event listeners inside effects when they are no longer needed.

```js
useEffect(() => {
  const timer = setInterval(() => {
    console.log("Running");
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

## 6. WeakMap

A WeakMap stores key-value pairs where keys must be objects or non-registered symbols.

Its object keys are held weakly. If an object key has no other reachable references, it can be garbage collected.

```js
const weakMap = new WeakMap();

let user = {
  name: "Alex"
};

weakMap.set(user, "User Data");

console.log(weakMap.get(user));

user = null;
```

**Output before releasing `user`:**
```text
User Data
```

After `user` is released, the key may be garbage collected. You cannot reliably observe exactly when that happens.

**Important points:**
- Object keys are weakly held.
- Not iterable.
- No `size` property.
- Useful for associating private metadata with objects without keeping those objects alive solely through the map.

## 7. WeakSet

A WeakSet stores objects or non-registered symbols as weakly held values.

```js
const weakSet = new WeakSet();

let user = {
  name: "Alex"
};

weakSet.add(user);

console.log(weakSet.has(user));
```

**Output:**
```text
true
```

**Important points:**
- Stores objects or non-registered symbols.
- Values are weakly held.
- Not iterable.
- No `size` property.
- Useful for tracking objects without strongly retaining them.

### Map vs WeakMap vs Set vs WeakSet

| Feature | Map | WeakMap | Set | WeakSet |
|---|---|---|---|---|
| Stores | Key-value pairs | Key-value pairs | Values | Values |
| Object references | Strong | Weak keys | Strong | Weak |
| Iterable | Yes | No | Yes | No |
| Size property | Yes | No | Yes | No |
| Primitive entries | Yes | No | Yes | No |

---

## 8. Interview Questions

**Q1. What is garbage collection?**

Automatic memory cleanup that reclaims memory occupied by objects that are no longer reachable.

**Q2. What is a memory leak?**

Memory that is no longer needed but remains reachable, so garbage collection cannot reclaim it.

**Q3. Can we manually force garbage collection?**

Standard JavaScript does not provide a normal application-level way to force garbage collection.

**Q4. What is the difference between Map and WeakMap?**

Map holds keys strongly and is iterable. WeakMap weakly holds object keys and is not iterable.

**Q5. Why is WeakMap not iterable?**

Its keys can disappear through garbage collection at unpredictable times, so iteration and size tracking are not supported.

**Q6. How can memory leaks happen in React?**

Uncleaned timers, event listeners, subscriptions, and unnecessary retained references can cause memory leaks.

**Q7. Does setting a variable to null immediately free memory?**

No. It only removes that variable's reference. Other references may still exist, and garbage collection is not immediate.

---

## 9. Output-Based Practice

Try solving these before checking the answers.

**Q1.**

```js
let user = {
  name: "Alex"
};

let anotherUser = user;

user = null;

console.log(anotherUser.name);
```

**Q2.**

```js
const map = new Map();

let obj = { id: 1 };

map.set(obj, "Data");

obj = null;

console.log(map.size);
```

**Q3.**

```js
const weakMap = new WeakMap();

let obj = { id: 1 };

weakMap.set(obj, "Data");

console.log(weakMap.has(obj));
```

**Q4.**

```js
const set = new Set();

set.add(10);
set.add(10);
set.add(20);

console.log(set.size);
```

**Q5.**

```js
const users = [];

function addUser() {
  users.push({ name: "Alex" });
}

addUser();
addUser();

console.log(users.length);
```

### Answers

1. `"Alex"` — `anotherUser` still references the object.
2. `1` — Map strongly retains its key.
3. `true` — the object is still referenced by `obj`.
4. `2` — Set stores unique values.
5. `2` — both objects remain in the array.

---

## Quick Revision Summary

| Concept | Key Point |
|---|---|
| Stack | Function execution data |
| Heap | Dynamically allocated objects |
| Garbage Collection | Reclaims unreachable memory |
| Memory Leak | Unneeded memory remains reachable |
| `Map` | Strongly held keys; iterable |
| `WeakMap` | Weakly held object keys; not iterable |
| `Set` | Unique values |
| `WeakSet` | Weakly held objects; not iterable |

**Next Topic: Browser JavaScript — DOM, Event Bubbling, Capturing and Event Delegation.**