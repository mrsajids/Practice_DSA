/* Hoisting : JavaScript hoisting is the behavior where the engine allocates memory for variable,function, and class declarations at the top of their scope before executing code */

var a = 10;

function test() {
    console.log(a);
    var a = 20;
    console.log(a);
}

test();
console.log(a);