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

class Person {
    constructor(name) {
        this.name = name
    } 
    introduce() {
        return "Hi, I am Sajeed"
    }
}

class Employee extends Person {
    constructor(name, role) {
        super(name)
        this.role=role
    }
    getRole() {
        return this.role
    }
}

const emp1 = new Employee("Sajeed", "Frontend Developer");

console.log(emp1.introduce());
console.log(emp1.getRole());

console.log(emp1 instanceof Employee); // true
console.log(emp1 instanceof Person);   // true
