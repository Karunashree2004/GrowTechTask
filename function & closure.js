//function declaration with example
// console.log(greet("Aone"));
// function greet(name){
//     return `Hello welcome, ${name}!`
//}
// console.log(greet("Aone"));
// console.log(greet("Bone"));
// console.log(greet("Alone"));
// console.log(greet("One"));

//function declaration without example
// const greet = function(name){
//     return `hello welcome,${name}!`
// }
// console.log(greet("Aone"));
// function declaration with arrow function
// const greet = (name)=>{
//     return `hello welcome,${name}!`
// }
// console.log(greet("Aone"));

// function Multipleoftwo(a,b){
//     return a/b;
// }
// const Multipledeclaration= function(a,b){
//     return a*b;
// }
// const MultibyArrowfunction =(a,b)=>a*b;
// console.log(Multipleoftwo(2,3));
// console.log(Multipledeclaration(2,3));
// console.log(MultibyArrowfunction(2,3));
//function declaration with parameter *are placeholders
// function intraduced(name,age){
//     return `hi iam ${name}, and ${age} years old`
// }
// console.log(intraduced("john",28));

// function withReturnSum(a,b){
//     return a*b;
// }
// function withouterReturnSum(a,b){
// }
// console.log(withReturnSum(2,3));
// console.log(withouterReturnSum(2,3))

// function order (item = "coffee",qty = 1){
//     return`${qty},${item}`;
// }
// console.log(order());
// console.log(order("tea",3));

function outerfunction(){
    let secreate = console.log("iam the secreate");

    function innerfunction(){
    console.log(secreate);
    }
    return innerfunction;
}
let Myclosure = outerfunction();
Myclosure();

function sum(){
    let a=15;
    console.log(a);
}
sum();
