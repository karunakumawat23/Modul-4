//!Problem Statement:
//*Write a program that takes an integer input representing a person's age and prints the corresponding age group based on the following conditions:
//?If the age is less than 13, print "Child"
// If the age is 13 or more but less than 20, print "Teen"
// If the age is 20 or more but less than 60, print "Adult"
// If the age is 60 or more, print "Senior"


// let age = 12;

// if (age < 13) {
//     console.log("Child");
// } else if (age >= 13 && age < 20) {
//     console.log("Teen");
// } else if (age >= 20 && age < 60) {
//     console.log("Adult");
// } else if (age >= 60) {
//     console.log("Senior");
// }


// function greet() {
//     let name = "sam";
//   console.log("Hello, " + name);
  
// }
// greet();


// let message = "Hi";

// function showMessage() {
//   console.log(message);
// }

// showMessage();


// function showAge() {
//   let age = 25;
//   console.log(age);
// }

// showAge();
// console.log(age);

// function one() {
//   let msg = "Secret";
// }

// function two() {
//   console.log(msg);
// }

// one();
// two();

// function greetingMessage() {
//   let greet = "Hi";
//   console.log(greet);
// }
// console.log(greet);  

// let city = "Lahore";

// function showCity() {
//   console.log(city);
// }

// showCity();

// Problem Statement:
// Write a program that takes an integer as input and prints whether it is "Positive", "Negative", or "Zero"
// let number = 0;
// if(0 < number){
//     console.log("positive");
// }else if(0 > number){
//     console.log("negative"); 
// }else{
//     console.log("zero");
// }


// Problem Statement:
// Write a program that takes three integers as input and prints the largest among them. If two or more numbers are equal and also the largest, print that number once.
// let number = 3
// let number2 = 4;
// let number3 = 6
// if(number <= number2){
//     console.log(number);  
// }else if(number2 <= number3){
//     console.log(number2);   
// }else if(number3 <= number){
//     console.log(number3); 
// }

// let number = 3;
// let number2 = 6;
// let number3 = 7;
// let largest;
 
// if(number >= number2 && number >= number3){
//     largest = number
// }else if(number2 >= number3 && number2 >= number){
//     largest = number2
// }else{
//     largest = number3
// }
// console.log(largest);


                   //!  bigst 2 number
// let number = 2 ;
// let number2 = 4;
// let largest;

// if(number >= number2){
//     largest = number
// }else{
//     largest = number2
// }
// console.log(largest);


//?Problem Statement:
// Write a program that takes an integer as input and checks:
// If the number is divisible by both 3 and 5, print "FizzBuzz"
// If it is divisible only by 3, print "Fizz"
// If it is divisible only by 5, print "Buzz"
// If it is divisible by neither, print the number itself


// let number = 3;
// if(number % 3 ==0 && number % 5){
//     console.log("FizzBuzz");   
// } else if(number % 3==0 ){
//     console.log("fizz");
// }else if(number % 5 == 0){
//     console.log("buzz");
// }

// Problem Statement:
// Write a program that takes a student's score as an integer input (0 to 100) and prints the corresponding grade based on the following rules:
// 90 to 100 → "A"
// 80 to 89 → "B"
// 70 to 79 → "C"
// 60 to 69 → "D"
// Below 60 → "F

// let score = 85;  
// if (score >= 90 && score <= 100) {
//     console.log("A");
// } else if (score >= 80 && score <= 89) {
//     console.log("B");
// } else if (score >= 70 && score <= 79) {
//     console.log("C");
// } else if (score >= 60 && score <= 69) {
//     console.log("D");
// } else if (score >= 0 && score < 60) {
//     console.log("F");
// } else {
//     console.log("Invalid score");

//?Write a program that takes a year as input and checks if it is a leap year.
// A year is a leap year if:
// It is divisible by 4, and
// Not divisible by 100, unless it is also divisible by 400.
// Print "Leap Year" if it is a leap year, otherwise print "Not a Leap Year".
// let year = 2023;

// if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//     console.log("Leap Year");
// } else {
//     console.log("Not a Leap Year");
// }


// Problem Statement:
// Write a program that takes a single character as input and checks whether it is a digit (0-9).
// If the character is a digit, print "Digit".
// If not, print "Not a Digit".

// let char = '5'; 

// if (char >= '0' && char <= '9') {
//     console.log("Digit");
// } else {
//     console.log("Not a Digit");
// }


// let a = "first side";
// let b = "second side";
// let c = "third side"

// if (a + b > c && a + c > b && b + c > a) {
//     if (a === b && b === c) {
//         console.log("Equilateral");
//     } else if (a === b || b === c || a === c) {
//         console.log("Isosceles");
//     } else {
//         console.log("Scalene");
//     }
// } else {
//     console.log("Not a valid triangle");
// }

// let temperature = 25;

// if (temperature < 0) {
//     console.log("Freezing");
// } else if (temperature >= 0 && temperature <= 20) {
//     console.log("Cold");
// } else if (temperature >= 21 && temperature <= 30) {
//     console.log("Warm");
// } else {
//     console.log("Hot");
// }

// Problem Statement:
// Write a program that takes a single character as input and checks whether it is an uppercase letter, a lowercase letter, or not a letter at all.
// If the character is between 'A' and 'Z', print "Uppercase"
// If the character is between 'a' and 'z', print "Lowercase"
// // Otherwise, print "Not a letter"
 
// let char = "c"

// if (char >= 'A' && char <= 'Z') {
//     console.log("Uppercase");
// } else if (char >= 'a' && char <= 'z') {
//     console.log("Lowercase");
// } else {
//     console.log("Not a letter");
// }


//? Problem Statement:
// Write a program that takes an integer between 1 and 12 as input, representing the month number, and prints the number of days in that month (not considering leap years).
// Print "31" for months: 1, 3, 5, 7, 8, 10, 12
// Print "30" for months: 4, 6, 9, 11
// Print "28" for month: 2
// If the number is not between 1 and 12, print "Invalid month"


// let month = 3
// if (month == 1 || month == 3 || month == 5 || month == 7 || month == 8 || month == 10 || month == 12) {
//     console.log("31");
// } else if (month == 4 || month == 6 || month == 9 || month == 11) {
//     console.log("30");
// } else if (month == 2) {
//     console.log("28");
// } else {
//     console.log("Invalid month");
// }

//?Problem Statement:
// Write a program that takes a positive integer as input and checks whether its last digit is:
// Even → print "Ends with even"
// Odd → print "Ends with odd"
// let num = 347;  
// let lastDigit = num % 10;
// if (lastDigit % 2 === 0) {
//     console.log("Ends with even");
// } else {
//     console.log("Ends with odd");
// }

// Write a program that takes an integer as input and prints a message based on both its sign and whether it's even or odd:
// If it's a positive even number, print "Positive Even"
// If it's a positive odd number, print "Positive Odd"
// If it's a negative even number, print "Negative Even"
// If it's a negative odd number, print "Negative Odd"
// If it's zero, print "Zero"

// Program to check number sign and parity (even/odd)

// let num = 1;

// if (num === 0) {
//     console.log("Zero");
// }
// else if (num > 0) {
//     if (num % 2 === 0) {
//         console.log("Positive Even");
//     } else {
//         console.log("Positive Odd");
//     }
// }
// else {
//     if (num % 2 === 0) {
//         console.log("Negative Even");
//     } else {
//         console.log("Negative Odd");
//     }
// }

// Problem Statement:
// Write a program that takes a single integer as input and checks whether it is even or odd.
// If the number is divisible by 2, print "Even"
// Otherwise, print "Odd"

// let num = 17; 

// if (num % 2 === 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }

// Write a program that takes a positive two-digit integer as input and checks whether its tens digit is even.
// If the tens digit is even, print "Even Tens"
// Otherwise, print "Odd Tens"

// let num = 47; 
// let tens = Math.floor(num / 10);  
// if (tens % 2 === 0) {
//     console.log("Even Tens");
// } else {
//     console.log("Odd Tens");
// }


// Program to check Odd/Even and Adult/Minor without built-in methods

let age = 19;
if (age % 2 !== 0) {  
    if (age >= 18) {
        console.log("Odd Adult");
    } else {
        console.log("Odd Minor");
    }
} else {   
    if (age >= 18) {
        console.log("Even Adult");
    } else {
        console.log("Even Minor");
    }
}
