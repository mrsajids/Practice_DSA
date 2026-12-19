# Browser JavaScript – DOM and Events

## Topic Navigation

1. [What is the DOM?](#1-what-is-the-dom)
2. [Selecting DOM Elements](#2-selecting-dom-elements)
3. [Modifying DOM Elements](#3-modifying-dom-elements)
4. [Event Handling](#4-event-handling)
5. [Event Bubbling](#5-event-bubbling)
6. [Event Capturing](#6-event-capturing)
7. [Event Propagation](#7-event-propagation)
8. [Event Delegation](#8-event-delegation)
9. [Prevent Default vs Stop Propagation](#9-prevent-default-vs-stop-propagation)
10. [Interview Questions](#10-interview-questions)
11. [Output-Based Practice](#11-output-based-practice)

---

## 1. What is the DOM?

DOM stands for Document Object Model.

The browser converts HTML into a tree-like structure of objects that JavaScript can access and modify.

Example HTML:

```html
<body>
  <h1>Hello</h1>
  <button>Click</button>
</body>
```

DOM structure:

```text
Document
 └── html
      └── body
           ├── h1
           └── button
```

**Interview point:** The DOM is an API that allows JavaScript to interact with HTML elements, their content, attributes, and styles.

## 2. Selecting DOM Elements

Common methods:

| Method | Purpose |
|---|---|
| `getElementById()` | Select by ID |
| `getElementsByClassName()` | Select by class |
| `getElementsByTagName()` | Select by tag |
| `querySelector()` | First matching CSS selector |
| `querySelectorAll()` | All matching CSS selectors |

Example:

```js
const title = document.getElementById("title");
const button = document.querySelector(".btn");
const items = document.querySelectorAll("li");
```

**Important difference:**

- `querySelector()` returns the first matching element.
- `querySelectorAll()` returns a static NodeList.
- `getElementsByClassName()` returns a live HTMLCollection.

## 3. Modifying DOM Elements

JavaScript can change content, styles, and attributes.

```js
const heading = document.querySelector("h1");

heading.textContent = "Welcome";
heading.style.color = "blue";
heading.setAttribute("title", "Main heading");
```

**`innerHTML` vs `textContent`**

| `innerHTML` | `textContent` |
|---|---|
| Parses HTML markup | Treats content as text |
| Can create HTML elements | Does not parse HTML |
| Unsafe with untrusted input | Safer for plain text |

Example:

```js
element.innerHTML = "<b>Hello</b>";
element.textContent = "<b>Hello</b>";
```

The first displays bold text. The second displays the literal text `<b>Hello</b>`.

**Security point:** Avoid inserting untrusted user input through `innerHTML` because it can introduce XSS vulnerabilities.

## 4. Event Handling

Events are actions that happen in the browser, such as clicks, typing, and form submission.

Use `addEventListener()` to listen for events.

```js
const button = document.querySelector("button");

button.addEventListener("click", () => {
  console.log("Button clicked");
});
```

Common events:

- `click`
- `input`
- `change`
- `submit`
- `keydown`
- `keyup`
- `mouseover`
- `DOMContentLoaded`

**Event object:**

```js
button.addEventListener("click", (event) => {
  console.log(event.type);
  console.log(event.target);
});
```

`event.target` identifies the element where the event originated.

## 5. Event Bubbling

Event bubbling means an event starts from the target element and travels upward through its ancestors.

Example:

```html
<div id="parent">
  <button id="child">Click</button>
</div>
```

```js
parent.addEventListener("click", () => {
  console.log("Parent");
});

child.addEventListener("click", () => {
  console.log("Child");
});
```

When the button is clicked:

**Output:**

```text
Child
Parent
```

**Order:** Target → Parent → Ancestors → Document.

Most commonly used DOM events bubble.

## 6. Event Capturing

Event capturing means the event travels from the outer ancestor toward the target element.

Enable capturing using the third argument `true` or the `capture` option.

```js
parent.addEventListener(
  "click",
  () => console.log("Parent"),
  true
);

child.addEventListener(
  "click",
  () => console.log("Child")
);
```

When the button is clicked:

**Output:**

```text
Parent
Child
```

**Order:** Document → Ancestors → Target.

## 7. Event Propagation

Event propagation describes how events travel through the DOM.

It has three phases:

1. Capturing phase – travels down toward the target.
2. Target phase – reaches the target element.
3. Bubbling phase – travels back up through ancestors.

```text
        Document
           |
         Parent
           |
         Child
```

**Important:** Event bubbling and capturing are two directions within the event propagation process.

## 8. Event Delegation

Event delegation means attaching one event listener to a parent instead of attaching separate listeners to every child.

It works because events bubble.

**Without delegation:**

```js
document.querySelectorAll("li").forEach((item) => {
  item.addEventListener("click", () => {
    console.log(item.textContent);
  });
});
```

**With delegation:**

```js
const list = document.querySelector("ul");

list.addEventListener("click", (event) => {
  if (event.target.matches("li")) {
    console.log(event.target.textContent);
  }
});
```

**Advantages:**
- Fewer event listeners.
- Better memory efficiency for large lists.
- Handles dynamically added child elements.
- Easier event management.

**Important:** Use `closest()` when clicks may originate from nested elements inside a child.

```js
list.addEventListener("click", (event) => {
  const item = event.target.closest("li");

  if (item && list.contains(item)) {
    console.log(item.textContent);
  }
});
```

## 9. Prevent Default vs Stop Propagation

These methods solve different problems.

### `preventDefault()`

Prevents the browser's default action.

Example: Prevent form submission or link navigation.

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Form handled with JavaScript");
});
```

### `stopPropagation()`

Stops the event from continuing through the propagation path.

```js
child.addEventListener("click", (event) => {
  event.stopPropagation();
  console.log("Child");
});
```

The parent click listener will not receive this event through propagation.

### Difference

| Method | Purpose |
|---|---|
| `preventDefault()` | Prevents default browser behavior |
| `stopPropagation()` | Stops event propagation |
| `stopImmediatePropagation()` | Also stops other listeners on the same target from running |

**Interview point:** `preventDefault()` does not stop bubbling.

---

## 10. Interview Questions

**Q1. What is the DOM?**

A programming interface that represents an HTML document as a tree of objects.

**Q2. Difference between `querySelector` and `querySelectorAll`?**

`querySelector` returns the first matching element. `querySelectorAll` returns a static NodeList of all matches.

**Q3. What is event bubbling?**

An event travels from the target element upward through its ancestors.

**Q4. What is event capturing?**

An event travels from outer ancestors toward the target element.

**Q5. What is event delegation?**

Attaching an event listener to a parent to handle events from its children.

**Q6. Why is event delegation useful?**

It reduces the number of listeners and works with dynamically added child elements.

**Q7. Difference between `event.target` and `event.currentTarget`?**

- `target`: Element where the event originated.
- `currentTarget`: Element whose event listener is currently executing.

**Q8. Difference between `preventDefault()` and `stopPropagation()`?**

The first prevents default browser behavior; the second stops propagation.

**Q9. What is XSS?**

Cross-Site Scripting is a security vulnerability where malicious scripts are injected into a webpage.

**Q10. Does every DOM event bubble?**

No. Some events do not bubble. Check the event's behavior before relying on delegation.

---

## 11. Output-Based Practice

Assume the HTML is:

```html
<div id="parent">
  <button id="child">Click</button>
</div>
```

**Q1.**

```js
parent.addEventListener("click", () => {
  console.log("Parent");
});

child.addEventListener("click", () => {
  console.log("Child");
});
```

What is the output when the button is clicked?

**Q2.**

```js
parent.addEventListener(
  "click",
  () => console.log("Parent"),
  true
);

child.addEventListener("click", () => {
  console.log("Child");
});
```

What is the output?

**Q3.**

```js
parent.addEventListener("click", () => {
  console.log("Parent");
});

child.addEventListener("click", (event) => {
  event.stopPropagation();
  console.log("Child");
});
```

What is the output?

**Q4.**

```js
child.addEventListener("click", (event) => {
  console.log(event.target.id);
  console.log(event.currentTarget.id);
});
```

What is the output?

**Q5.**

```js
const list = document.querySelector("ul");

list.addEventListener("click", (event) => {
  console.log(event.target.textContent);
});
```

If a child `<li>` is clicked, which element's text is logged?

### Answers

1. `Child` → `Parent`
2. `Parent` → `Child`
3. `Child`
4. `child` → `child`
5. The clicked element's text. If a nested element inside the `<li>` is clicked, `target` may be that nested element instead.

---

## Quick Revision Summary

| Concept | Key Point |
|---|---|
| DOM | HTML represented as objects |
| `querySelector` | First matching element |
| `querySelectorAll` | Static NodeList |
| Bubbling | Target → Parent |
| Capturing | Parent → Target |
| Event Delegation | Parent handles child events |
| `event.target` | Event origin |
| `event.currentTarget` | Current listener element |
| `preventDefault()` | Prevents default behavior |
| `stopPropagation()` | Stops event propagation |

**Next Topic: JavaScript Performance — Debouncing, Throttling and Memoization.**