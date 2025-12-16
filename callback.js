function calculate(a,b,operation){
    return operation(a,b); // calling the call back //calculate is a function
}
function add(x,y){
    return x+y;
}
function sub(x,y){
    return x-y;
}
function multi(x,y){
    return x*y;
}
function div(x,y){
    return x%y;//x/y=0.66666
}
console.log(calculate(2,3,add));
console.log(calculate(2,3,sub));
console.log(calculate(2,3,multi));
console.log(calculate(2,3,div));