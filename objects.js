// const student = {
//     name :"abcd",
//     age : 25,
//     studentId:"STD001"
// }
// console.log(student.studentId);
// console.log(student['studentId']);

const student = {
    name :"abcd",
    age : 25,
    studentId:"STD001",
    greet:function(){
        console.log('hello' + this.name);
        console.log('Iam' + this.age);
        console.log('my Id' + this.studentId);
    }
}
//student.greet();
//to get all keys in object
console.log(Object.keys(student));
//to get the all values in object
console.log(Object.values(student));
//it will gie key and value in one array
console.log(Object.entries(student));