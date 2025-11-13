//* Modern JavaScript - EcmaScript 2015

// LET AND CONST - EcmaScript 2015

// ex1. With the help of var keyword
// var name = "kumar";
// if(true){
//     var name = "vishal";
//     console.log(name);
// } 
// name = "gupta";
// console.log(name);
// ? let Keyword: The let keyword is used to declare variables with block scope.
//Variables declared with let are mutable, meaning their values can be reassigned.

// ex2. with the help of let keyword
// let name = "kumar";
// if(true){
//     let name = "vishal";
//     console.log(name);
// } 
// name = "gupta";
// console.log(name);


// ? const Keyword: The const keyword is used to declare variables with block scope
// but once a value is assigned to a const variable, it cannot be reassigned. const 
// variables are immutable.

// ex3. with the help of const keyword

// const name = "kumar";
// if(true){
//     const name = "vishal";
//     console.log(name);
// } 
// name = "gupta";
// console.log(name);



// ? Expression Evaluation: Template expressions can include any valid JavaScript expression.
let num = 5;
console.log(`5 * ${num} = ${5*num}`);
