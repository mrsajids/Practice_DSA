/* Hoisting : JavaScript hoisting is the behavior where the engine allocates memory for variable,function, and class declarations at the top of their scope before executing code */

// var a = 10;

// function test() {
//     console.log(a);
//     var a = 20;
//     console.log(a);
// }

// test();
// console.log(a);
// ===========================================================================

// function outer() {
//   let count = 0;

//   function inner() {
//     count++;
//     console.log(count);
//   }

//   return inner;
// }

// // const counter = outer();

// // counter(); 
// // counter(); 
// // counter(); 

// // const counter1 = outer();
// // const counter2 = outer();

// outer();//1
// outer();//2
// outer();//1
// outer();//3
// outer();//2

// ===========================================================
// Difference between arrow function and normal function
// const user = {
//   name:'Sam',
//   greet(){
//     console.log(this.name);

//   }
// }

// const user = {
//   name:'Sam',
//   greet:()=>{
//     console.log(this.name);

//   }
// }
// user.greet()

// ============================================================================
// class object prototype constructor
// class Employee {
//     constructor(name, role, sal) {
//         this.name=name
//         this.role=role
//         this.sal=sal
//     }
//     getDetails(){
//         console.log(this.name,this.role,this.sal);
//         return {name:this.name,role:this.role,sal:this.sal}
//     }
// }

// const emp1 = new Employee("Sajeed", "Frontend Developer", 50000);
// const emp2 = new Employee("Rahul", "Backend Developer", 60000);

// console.log(emp1.getDetails());
// console.log(emp2.getDetails());


// console.log(emp1.getDetails === emp2.getDetails); // true

// console.log(emp1.hasOwnProperty("name"));
// console.log(emp1.hasOwnProperty("getDetails"));

// console.log(Employee.prototype.hasOwnProperty("getDetails"));

// console.log(Object.getPrototypeOf(emp1) === Employee.prototype);
//=================================================================

// class Person {
//     constructor(name) {
//         this.name = name
//     } 
//     introduce() {
//         return "Hi, I am Sajeed"
//     }
// }

// class Employee extends Person {
//     constructor(name, role) {
//         super(name)
//         this.role=role
//     }
//     getRole() {
//         return this.role
//     }
// }

// const emp1 = new Employee("Sajeed", "Frontend Developer");

// console.log(emp1.introduce());
// console.log(emp1.getRole());

// console.log(emp1 instanceof Employee); // true
// console.log(emp1 instanceof Person);   // true

// =====================================================================
// Promises and methods
// Create a Promise that resolves with "Success" after 2 seconds.
// const p1 = new Promise((resolve) => {
//     setTimeout(() => {
//         resolve('success')
//     }, 2000);
// })
// // p1.then(result => console.log(result))


// // // Create a Promise that rejects with an error message after 2 seconds.
// const p2 = new Promise((resolve, rej) => {
//     setTimeout(() => {
//         rej('failed')
//     }, 2000);
// })
// // p2.then(result => console.log(result)).catch(err => console.log(err))

// //Create a delay(ms) function using Promises.
// // function delay(ms) {
// //     return new Promise((res, rej) => {
// //     setTimeout(() => {
// //         res('failed')
// //     }, ms);
// // })
// // }
// // console.log(delay(200));/

// //Execute multiple Promises and get the results of all, including failures, using Promise.allSettled().

// const result = Promise.allSettled([p1, p2]);

// result.then((data) => console.log(data));

// ================================================================================================
// Task: Create a search input that logs the user's search text only after they stop typing for 1 second.
// function debounce(delay) {
//     let id;
//     return function (text) {
//         clearTimeout(id);
//         id = setTimeout(() => {
//             console.log(text);
//         }, delay);
//     }
// }

// // Create debounced function
// const search =  debounce(700);

// // Call multiple times
// search("j");
// search("ja");
// search("jav");
// search("java");
// search("javascr");
// search("javascript");

// =======================================================================================
// Task: Create a throttle function that executes a callback at most once every 1 second.
function throttle(delay = 1000) {
    let lastCall = 0;
    return function (text) {
        const now = Date.now();
        // 5000 - 3000 > 1000
        if (now - lastCall >= delay) {
            lastCall = now;
            console.log(text);
        }
    }
}

const scroll = throttle();

// Test every 200ms
let i = 0;
const interval = setInterval(() => {
    scroll(i++);

    if (i === 20) {
        clearInterval(interval);
    }
}, 200);