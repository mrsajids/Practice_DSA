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