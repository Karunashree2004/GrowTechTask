// //fizz buzz
// for (let i=1;i<=100;i++)
// if(i%3==0 && i%5==0 ){
//     console.log("fizz Buzz");
// }else if(i%3==0){
//     console.log("fizz");
// } else if (i%5==0){
//     console.log("buzz");
// }else{
//     console.log(i);
// }
// //print all the even numbers from 1-100 using for loop
// for(let i=1;i<=100;i++){
//     if(i%2==0)
//     console.log(i);
// }
// //print all the odd numbers from 1-100 using for loop
// for(let i=1;i<=100;i++){
//     if(i%2!=0)
//     console.log(i);
// }
// //login 
// function login(username, password) {
//   const users = {
//     karuna: "1234",
//     admin: "admin123"
//   };
//   if (!users[username]) {
//     return "User Not Found";
//   } 
//   else if (users[username] === password) {
//     return "LogIn Successfull";
//   } 
//   else {
//     return "Invalid Password or Usename";
//   }
// }

// console.log(login("karuna", "1234"));     
// console.log(login("karuna", "1111"));      
// console.log(login("john", "1234")); 

// //print all the prime number only from 1 to 100 using for loop
// for (let num = 2; num <= 100; num++) {
//     let isPrime = true;

//     for (let i = 2; i < num; i++) {
//         if (num % i === 0) {
//             isPrime = false;
//             break;
//         }
//     }

//     if (isPrime) {
//         console.log(num);
//     }
// }

// //print reverse from 100 to 1 using for loop
// for(i=100;i>=1;i--)
//   console.log(i);

// //print all the even numbers from 1-100 using while loop
// let num=1;
// while(num<=100){
//   if(num%2==0){
//   console.log(num);
// }
//   num++;
// }
// //print all the odd numbers from 1-100 using while loop
// let j=1;
// while(j<=100){
//   if(j%2!=0){
//   console.log(j);
// }
//   j++;
// }
// //print reverse from 100 to 1 using while loop
// let k=100;
// while(k>=1){
//   console.log(k);
//   k--;
// }
// //print all the prime numbers only from 1 to 100 using while loop
// let a=2;
// while (a<= 100); {
//   let m=a;
//   let isPrime = true;

//     while(m<=a/2) {
//         if (a % i === 0) {
//             isPrime = false;
//             break;
//         }
//     }

//     if (isPrime) {
//         console.log(a);
//     }
//     a++;
// }

// //print all the even numbers from 1-100 using do while loop
// let b=1;
// do{
//   if(b%2==0){
//   console.log(b);
// }
//   b++;
// }while(b<=100)

// //print all the odd numbers from 1-100 using do while loop
// let c=1;
// do{
//   if(c%2!=0){
//   console.log(c);
// }
//   c++;
// }while(c<=100)

// //print reverse from 100 to 1 using do while loop
// let d=100;
// do{
//   console.log(d);
//   d--;
// }while(d>=1)

// // print all the prime numbers only from 1 to 100 using do while loop
// let s = 2;

// do {
//     let i = 2;
//     let isPrime = true;

//     do {
//         if (s % i === 0 && s !== 2) {
//             isPrime = false;
//             break;
//         }
//         i++;
//     } while (i <= s/ 2);

//     if (isPrime) {
//         console.log(s);
//     }

//     s++;
// } while (s<= 100);

//build a ATM work flow using if else or switch statements
let balance = 5000; // initial balance
let pin = 1234;

let enteredPin = 1234; // simulate user input
let choice = 2;       // 1=Check Balance, 2=Withdraw, 3=Deposit
let amount = 1000;    // withdrawal/deposit amount

if (enteredPin === pin) {
  console.log("PIN verified");

  switch (choice) {
    case 1:
      console.log("Your balance is:", balance);
      break;

    case 2:
      if (amount <= balance) {
        balance -= amount;
        console.log("Withdrawal successful");
        console.log("Remaining balance:", balance);
      } else {
        console.log("Insufficient balance");
      }
      break;

    case 3:
      balance += amount;
      console.log("Deposit successful");
      console.log("Updated balance:", balance);
      break;

    default:
      console.log("Invalid option selected");
  }
} else {
  console.log("Incorrect PIN");
}

