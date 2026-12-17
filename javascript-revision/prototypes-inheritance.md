# JavaScript – Topic 11: Prototypes, Prototype Chain & Inheritance

## 📌 Topic Navigation

1. [What is a Prototype?](#1-what-is-a-prototype)
2. [Prototype Chain](#2-prototype-chain)
3. [__proto__ vs prototype](#3-__proto__-vs-prototype)
4. [Constructor Functions](#4-constructor-functions)
5. [Prototypal Inheritance](#5-prototypal-inheritance)
6. [Object.create()](#6-objectcreate)
7. [Classes in JavaScript](#7-classes-in-javascript)
8. [extends and super](#8-extends-and-super)
9. [Important Interview Questions](#9-important-interview-questions)
10. [Output-Based Practice](#10-output-based-practice)

---

## 1. What is a Prototype?

Every JavaScript object has an internal link to another object called its **prototype** (except objects with a null prototype).

A prototype allows objects to inherit properties and methods from other objects.

```js
const user = {
  name: "John"
};

console.log(user.toString);
// [Function: toString]
```

Where does `toString()` come from?

It is inherited from `Object.prototype`.

**Important points:**
- JavaScript uses prototypal inheritance.
- Objects can inherit properties and methods from other objects.
- Shared methods can be stored on a prototype instead of being duplicated in every object.

## 2. Prototype Chain

When we access a property on an object, JavaScript searches:

1. First, inside the object itself.
2. Then, inside its prototype.
3. Then, inside the prototype's prototype.
4. Continues until it finds the property or reaches `null`.

This is called the **prototype chain**.

```js
const parent = {
  greet() {
    return "Hello";
  }
};

const child = {
  name: "John"
};

Object.setPrototypeOf(child, parent);

console.log(child.name);   // John
console.log(child.greet()); // Hello
```

Prototype chain:

```text
child
  |
  v
parent
  |
  v
Object.prototype
  |
  v
null
```

If a property is not found anywhere in the chain, JavaScript returns `undefined`.

```js
console.log(child.age);
// undefined
```

## 3. __proto__ vs prototype

This is a very common interview question.

### __proto__

`__proto__` is a legacy accessor that exposes an object's internal prototype.

```js
const parent = {
  greet() {
    return "Hello";
  }
};

const child = {};

child.__proto__ = parent;

console.log(child.greet());
// Hello
```

Prefer `Object.getPrototypeOf()` and `Object.setPrototypeOf()` for explicit prototype access.

### prototype

The `prototype` property exists on ordinary constructor functions and is used when creating objects with `new`.

```js
function User(name) {
  this.name = name;
}

User.prototype.greet = function () {
  return "Hello " + this.name;
};

const user = new User("John");

console.log(user.greet());
// Hello John
```

### Difference

| __proto__ | prototype |
|---|---|
| Accessor for an object's prototype | Property on constructor functions |
| Used to inspect/set an object's prototype | Used as the prototype for instances created with new |
| Available through inherited accessor on ordinary objects | Exists on ordinary constructor functions |

**Remember:**

`user.__proto__ === User.prototype`

```js
console.log(
  Object.getPrototypeOf(user) === User.prototype
);
// true
```

## 4. Constructor Functions

A constructor function is a regular function used with the `new` keyword to create objects.

```js
function User(name, age) {
  this.name = name;
  this.age = age;
}

const user1 = new User("John", 25);
const user2 = new User("Sam", 30);

console.log(user1.name); // John
console.log(user2.name); // Sam
```

### What happens when we use new?

1. A new empty object is created.
2. Its prototype is linked to the constructor's `prototype`.
3. The constructor executes with `this` pointing to the new object.
4. The new object is returned (unless the constructor explicitly returns another object).

### Adding methods using prototype

```js
function User(name) {
  this.name = name;
}

User.prototype.greet = function () {
  return `Hello ${this.name}`;
};

const user1 = new User("John");
const user2 = new User("Sam");

console.log(user1.greet()); // Hello John
console.log(user2.greet()); // Hello Sam
```

**Why use prototype?**

Without prototypes, defining a method inside the constructor creates a separate function for every instance.

Using the prototype allows instances to share the same method.

## 5. Prototypal Inheritance

Prototypal inheritance means one object can inherit properties and methods from another object.

```js
const animal = {
  eat() {
    console.log("Eating...");
  }
};

const dog = {
  bark() {
    console.log("Barking...");
  }
};

Object.setPrototypeOf(dog, animal);

dog.bark(); // Barking...
dog.eat();  // Eating...
```

Here, `dog` inherits `eat()` from `animal`.

**Important:** Inheritance does not copy the parent's properties. It creates a prototype link.

## 6. Object.create()

`Object.create()` creates a new object using an existing object as its prototype.

```js
const user = {
  greet() {
    return "Hello";
  }
};

const person = Object.create(user);

person.name = "John";

console.log(person.name);    // John
console.log(person.greet()); // Hello
```

Check the prototype:

```js
console.log(Object.getPrototypeOf(person) === user);
// true
```

**Use case:** Creating objects with a specific prototype.

## 7. Classes in JavaScript

ES6 introduced class syntax to create objects and implement inheritance.

Classes are primarily syntactic sugar over JavaScript's prototype-based inheritance.

```js
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello ${this.name}`;
  }
}

const user = new User("John", 25);

console.log(user.name);    // John
console.log(user.greet()); // Hello John
```

**Important points:**
- `constructor()` initializes object properties.
- Methods are stored on the class prototype.
- Classes must be called with `new`.
- Class declarations are not usable before initialization because of the TDZ.
- Class bodies execute in strict mode.

Check prototype:

```js
console.log(
  Object.getPrototypeOf(user) === User.prototype
);
// true
```

## 8. extends and super

### extends

Used to create a child class that inherits from a parent class.

### super

Used to call the parent constructor or access parent methods.

```js
class Animal {
  constructor(name) {
    this.name = name;
  }

  eat() {
    return `${this.name} is eating`;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }

  bark() {
    return `${this.name} is barking`;
  }
}

const dog = new Dog("Tommy", "Labrador");

console.log(dog.name);    // Tommy
console.log(dog.breed);   // Labrador
console.log(dog.eat());   // Tommy is eating
console.log(dog.bark());  // Tommy is barking
```

**Important interview points:**
- `extends` establishes inheritance.
- `super()` calls the parent constructor.
- In a derived class constructor, `super()` must be called before accessing `this`.
- `super.method()` calls a parent method.

### Method overriding

A child class can provide its own implementation of a parent method.

```js
class Animal {
  sound() {
    return "Animal sound";
  }
}

class Dog extends Animal {
  sound() {
    return "Bark";
  }
}

const dog = new Dog();

console.log(dog.sound());
// Bark
```

---

## 9. Important Interview Questions

**Q1. What is a prototype in JavaScript?**

An object from which another object can inherit properties and methods.

**Q2. What is the prototype chain?**

The sequence of prototype links JavaScript follows when searching for a property.

**Q3. Difference between __proto__ and prototype?**

`__proto__` accesses an object's prototype, while `prototype` is a property of constructor functions used for instances created with `new`.

**Q4. Why do we use prototype?**

To share methods across multiple instances instead of creating separate copies for each instance.

**Q5. What is prototypal inheritance?**

An object inherits properties and methods through its prototype link.

**Q6. What is Object.create()?**

It creates a new object with a specified prototype.

**Q7. Are JavaScript classes different from constructor functions?**

They provide different syntax and semantics, but both use prototypes for instance methods and inheritance.

**Q8. What is method overriding?**

When a child class provides its own implementation of a method inherited from its parent.

**Q9. Why is super() required in a derived class constructor?**

It initializes the parent part of the instance and must run before accessing `this`.

**Q10. Where are class methods stored?**

On the class's prototype, not separately on every instance.

---

## 10. Output-Based Practice

Predict the output before running the code.

### Q1. Prototype inheritance

```js
const parent = {
  value: 100
};

const child = {};

Object.setPrototypeOf(child, parent);

console.log(child.value);
```

### Q2. Property lookup

```js
const parent = {
  name: "Parent"
};

const child = Object.create(parent);

child.name = "Child";

console.log(child.name);
console.log(parent.name);
```

### Q3. Constructor prototype

```js
function User(name) {
  this.name = name;
}

User.prototype.age = 25;

const user = new User("John");

console.log(user.name);
console.log(user.age);
console.log(user.hasOwnProperty("age"));
```

### Q4. Shared methods

```js
function User(name) {
  this.name = name;
}

User.prototype.greet = function () {
  return "Hello";
};

const user1 = new User("John");
const user2 = new User("Sam");

console.log(user1.greet === user2.greet);
```

### Q5. Prototype chain

```js
const obj = {};

console.log(Object.getPrototypeOf(obj) === Object.prototype);
console.log(Object.getPrototypeOf(Object.prototype));
```

### Q6. Class inheritance

```js
class Animal {
  eat() {
    return "Eating";
  }
}

class Dog extends Animal {
  bark() {
    return "Barking";
  }
}

const dog = new Dog();

console.log(dog.eat());
console.log(dog.bark());
```

### Q7. Method overriding

```js
class Parent {
  show() {
    return "Parent";
  }
}

class Child extends Parent {
  show() {
    return "Child";
  }
}

const obj = new Child();

console.log(obj.show());
```

### Q8. super()

```js
class Parent {
  constructor() {
    this.value = 10;
  }
}

class Child extends Parent {
  constructor() {
    super();
    this.value = 20;
  }
}

const obj = new Child();

console.log(obj.value);
```

### Q9. Prototype vs own property

```js
const parent = {
  age: 25
};

const child = Object.create(parent);

child.name = "John";

console.log(Object.keys(child));
console.log("age" in child);
console.log(child.hasOwnProperty("age"));
```

### Q10. Class prototype

```js
class User {
  greet() {
    return "Hello";
  }
}

const user = new User();

console.log(user.hasOwnProperty("greet"));
console.log(User.prototype.hasOwnProperty("greet"));
```

---

**Revision target:**

Understand prototype lookup, constructor functions, shared methods, `__proto__` vs `prototype`, and class inheritance using `extends` and `super`.