//            //!defining and calling  function
// function sayHello(name){
//     return " hello " + name;
// }
// console.log(sayHello("karuna"));

               //! function Parameters

// function getResult(num1,num2,num3){
// console.log(num1-num2+num3)
// }

// getResult(2,3,4,5);
            //!sum
// function SumOfNumbers(num1,num2){
//    return num1+num2;
// }
// SumOfNumbers(1,2);

            //!multipal
//  function displayMultiply(a,b){
//    console.log(a*b);
// }
// displayMultiply(2,3);

                 //!subtract
// function Sub(a,b){
//    return a - b;
// }
// console.log(Sub(2,3));

                  //! returning value of a function
// function getSum(num1, num2) {
//  var total = num1 + num2;
//  return total;
// }
// console.log(getSum(5 ,5));


// function greetWorld() {
//  var greet = "Hello World!";
//  console.log(greet);
// }
// greetWorld();
// console.log(greetWorld()); 


//!Write a function squaresofnumbers which takes a number as a parameter, and runs a loop from 1 to the given number, and makes the number and square of a number as key, value pair. See the example below.
//!{1: 1, 2: 4, 3: 9, 4: 16, 5: 25, 6: 36, 7: 49, 8: 64, 9: 81, 10: 100, 11: 121, 12: 144, 13: 169, 14: 196, 15: 225, 16: 256, 17: 289, 18: 324, 19: 361, 20: 400}

// function square(limit){
//     var output={}
// for(let i = 1; i <= limit; i++){
//     output[i] = i * i;
// }
//   console.log(output);
  
// }
//     square(20);

//!Write a function that takes 2 strings as parameters and prints whose length is bigger, if both lengths are equal print two strings.


// function length(str1, str2){
//     if (str1.length === str2.length){
//         console.log(str1);
//         console.log(str2);
//     }else if(str1 > str2){
//            console.log(str1);
//     }else{
//         console.log(str2);
        
//     }
// }
//   length("hello", "welcome")
  
//!Write a function named license_checker that checks drivers speed, this function needs to take a parameter named speed.
//!If speed is less than 70 then prints “ok”.
//!If speed is more than 70 then function gives 1 point for each 5 km (this won’t count 70).
//!Example: for speed 80 the points should be “points:2” .
//!If the driver got more than 12 points, the function has to give “License suspended” 
//!output 85
// //!135
// function licenseChecker(speed) {
//   if (speed <= 70) {
//     console.log("Ok");
//   } else {
//     const points = Math.floor((speed - 70) / 5);
//     if (points > 12) {
//       console.log("License suspended");
//     } else {
//       console.log( points);
//     }
//   }
// }
// const input = require("readline-sync");
// let n = parseInt(input.question("enter"))
// licenseChecker(n)

//!Write a function named multiplesOfNumbers which takes an argument as limit, and runs a loop from o to that limit and prints the multiples of 3 and 5. Like the below.
// Input:
// 10
// 3 and 5 multiples => 3, 5, 6, 9, 10
  
//  function multiplesOfNumbers(limit){
//     var sum = 0;
//     for(let i = 0; i<= limit; i++){
//         if(i % 3=== 0 || i % 5 ==0 ){
//          sum+= i;    
//         }  
//     }
  
//     console.log(sum);
//  }
// const input = require("readline-sync")
//  let num = parseInt(input.question("karuna"));
//  multiplesOfNumbers(num)

// /

//!Write a function named average which takes 3 numbers and prints the sum of 3 numbers and the average of 3 numbers.

// function average(num1,num2,num3){
//     let sum = num1 +num2 +num3;
//     let average = sum / 3 ;
//     console.log("sum", sum);
//     console.log("average",average); 
// }
// average(5 , 7 ,9 )

//!Write a function named perfect() which takes 1 parameter and checks that given parameter is a perfect number or not. Perfect number means we will count the factors of a given number including 1 but you need to exclude the own number as its factor.
//!If it is a perfect number prints num is a perfect number hai or else prints num is not a perfect number hain.
  
// function perfect(num){
//     sum = 0;
//     for(let i = 1;i <num; i++){
//         if(num % i  ===0){
//             sum+= i;
//         }
//     }
//     if(num === sum){
//         console.log(num,"parfect number");
//     }else{
//         console.log( num,"not parfect number");
//     }
// }
// perfect(4);

//!Write a function named eligibleforvote which takes age as a parameter and prints if he/she is eligible to vote or not. ( Consider minimum age of voting to be 18. 
//!Example:If a user given age as less than 18 prints “not eligible “ or else if a user enters 18 or more than 18 prints “you are eligible”.
//!Input:

//  function eligibleforvote(age){
//     if(age < 18){
//         console.log("not eligible"); 
//     }else{
//         console.log("you are eligible");   
//     }
//  }
//  const input = require("readline-sync");
//   let n = parseInt(input.question("karuna"))
// eligibleforvote(n)

function findLargest(arr) {
    let max = arr[0];  
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log(findLargest([3,10,5,0,19])); 
