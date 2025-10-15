              
              //! for loops reverce question
//  for(var n=9;n>0;n--){
//    console.log(n)
// }

              //!print num 
// for(var i = 0; i < 3; i++){
// console.log(i)
// }

              //! while loops
          //!print the number 
// var count = 1;
// while (count < 10) {
//    console.log(count);
//    count +=2;
// }
  
                     //!odd Number
    
// var i=0;
// while (i<7){
//     if(i%2==0){
// console.log(i)
//     }
//     i++;
// }
                   //!do while loop
//                      //! print odd numbers
// var i=1
// do{
//   if(i%2==1){
//   console.log(i)
//   }
//   i++
// }
// while (i <=10)

                   //! m * n

// let m=5;
// let n=1
// do{
//    console.log(m*n)
// n++
// }        
// while(n<=4)

             //!sum         
// let sum=0
// let i=0
// do{
//   sum=sum+i 
//   console.log(sum)
//   i++
// }
// while(i<=10)

                  ///////////////////!!  
// let v=0
// do{
//    console.log(v)
//    v++;
// }

// while(v<=3)

              //////////////////////!

//  let v=0
//   do{
//    console.log(v)
// }
// while(v<=3)
// v++

      //! types of loops diffrent between while loop and  do while loop        
// let i=2
// do{
//    console.log(i);
// }
// while (i >10)
 
 
// while(i>10){
//    console.log(i);
// }     

       //! types of loop in for in loops
//  var cars = ["Maruti", "Mercedes", "BMW"];
// for (car in cars){


//    console.log(cars[car])}


// const campus_list=["Bangalore","Dharamshala","Pune","Bangalore_another"]
// for(let campus in campus_list){
//    console.log(campus)
// }


// let name=["shweta","rani","swati","mahi","shanti","sarmistha"]
// for(let lname of name){
//    console.log(lname);
// }

// let Navgurukul = ['Pune', 'Bangalore', 'Sarjapur'];
// for (let cmpKey in Navgurukul) {
//  console.log(cmpKey);
// }
// console.log(" ")
// for (let cmpValue of Navgurukul) {
//  console.log(cmpValue)
// }

// const campus={"camp_name":"Bangalore_campus","establish":2016,"election":"three_months"}
// for(let pro in campus){
//  console.log(campus[pro])
// }

// console.log(" ");
 
// for(let pro of campus){
//  console.log(pro)
// }

               //! check is number is pelindrom or not 
// const input = require("readline-sync");
//   let str = input.question("Enter your number:");
//   str = str.toLowerCase();
//  let reversed = "";
//   for(let i = str.length-1; i >= 0; i--){
//     reversed += str[i];
//   }
// if(str === reversed){
//     console.log("it is a palindrome");
// }else{
//     console.log("it is not a palidrome");
// }

       //!write a program to console all the numbers from 1 to 100.
// for(let i = 1; i <= 100; i++){
//     console.log(i);
// }

// const input = require("readline-sync")
//  let str = input.question("enter")
//  for(let i = 0; i <= str ; i++){
//     console.log(i);
    
//  }

          //!Write a program to console numbers between 1 to 100 which are divisible by 7.
// let n = 100;
// for(let i = 1; i <= n ; i++){
//     if(i % 7 == 0){
//         console.log(i);
//     }
// }


// const input = require("readline-sync")
// let num =  input.question("karuna")
// for(let i = 1; i <= num; i++){
//     if(i % 7 == 0){
//         console.log(i); 
//     }
// }

        //
             //!Write a program to calculate the sum of the numbers of 1 to 100 .
// let n = 100;
// let sum = 0;
 
// for(let i = 1 ; i <= n; i++){
//     sum = sum + i; 
// }
//  console.log(sum);


// Create a loop that takes 10 numbers as input from the user.

// After taking the input console the sum of all those numbers.

// This program will go like this. Each time using readline-sync will take a number input from the user.
// Then for example 10+16+9+10+56+78+98+43+21+76

// const input = require("readline-sync")
// let str = parseInt(input.question("karuna"))
// let sum = 0;
// for(let i = 0; i <= str; i++){
//     let number = parseInt(input.question(`Number ${i + 1}: `))
//     sum = sum + str;
// }console.log(sum);
 


              //!console this pattern using a loop. 1, -2, 3, -4, 5, -6 ..99, -100
// let n = 100;
// for(let i = 1 ; i <= n ; i++){
//     if(i % 2 == 0){
//         console.log(-i);
//     }else{
//         console.log(i);
//     }
// }

// const input = require("readline-sync")
// let num = input.question("karuna");
// for(let i = 0; i <= num; i++){
//     if(i % 2== 0 ){
//         console.log(-i);
//     }else{
//         console.log(i);
        
//     }
    
// }


//! Write a program where it will do the following things with 1 to 20 numbers:
//! When number is divisible by 3 print “Nav”
//! When number is divisible by 7 print “Gurukul”
//! The numbers which is divisible by 3 and 7 print “NavGurukul”
//! If it is not coming in any case above print number only.

// let n = 21;
// for(let i = 1;  i <= n ; i++){
//     if( i %  3==0 && i % 7 == 0){
//         console.log("navgurukul");
//     }else if(i % 3 == 0){
//         console.log("nav"); 
//     }else if( i % 7 == 0){
//         console.log("gurukul");   
//     }else{
//         console.log(i);
        
//     }
// }


// const input = require("readline-sync")
// let n = input.question("karuna")
// for(let i = 1;  i <= n ; i++){
//     if( i %  3==0 && i % 7 == 0){
//         console.log("navgurukul");
//     }else if(i % 3 == 0){
//         console.log("nav"); 
//     }else if( i % 7 == 0){
//         console.log("gurukul");   
//     }else{
//         console.log(i);
        
//     }
// }


          //!Print 1 to 10 numbers, but start initialization with 156.
// let i = 156;
// while (i < 166){
//     console.log(i - 155);
//     i++;
// }
//                       //! Try to print this pattern
//! 5 5 5 5 5
//! 4 4 4 4 4
//! 3 3 3 3 3
//! 2 2 2 2 2
//! 1 1 1 1 1

// let n =  5;
// for(let i = 5 ; i >= 1 ; i--){
//    let row = "";
//    for(let j = 1; j <= 5 ; j++){
//     row +=  i + " ";
//  }
//     console.log(row);
// // }

// Problem Statement:
// Write a program that takes a positive integer n as input and prints all numbers from 1 to n on the same line, separated by spaces.
// let n = 10;
// let result = ""
// for(i = 1; i <= n ; i++){ 
//        result+= i + ""
// } console.log(result);


// Write a program that takes a positive integer n as input and prints all even numbers from 1 to n inclusive, separated by spaces.

// let n = 10;
// for(i = 0 ; i<= n ; i=i+2){
//        console.log(i);
// }
  
// Write a program that takes a positive integer n as input and prints numbers from n down to 1, separated by spaces.

// let n = 10;  

// for (let i = n; i >= 1; i--) {
//   console.log(i); 
// }


// Write a program that takes a positive integer n as input and prints all multiples of 3 from 1 to n, separated by spaces.
// let n= 10;

// for(i = 1; i<=n ;i++){
//        if(i % 3==0){
//           console.log(i);
//        }
         
// }

//Write a program that takes a positive integer n as input and prints "Hello World" exactly n times, each on a new line.

// console.log(+123);


// let a = "10";
// let b = 5 ;

// console.log(Number(a) + b);
// console.log(a +String(b));
// console.log(Boolean(""));
// console.log(Boolean("hi"));
 


// let a = 12;
// let str = String(a)
// console.log(str);

// // console.log(+ "123");


// let items = [ "Apple,Mango, Milk,Bread Banana"]
// for(let i = 0; i< items.length; i++){
//        console.log("buying:", items[i]);
//        if(items[i]=== "Milk"){
//               console.log("Got milk , stop shopping");
//               break;
              
//        }    
// }

// for(let i = 1; i <= 5; i++){
//        if(i ===3){
//           continue;   
//        }
//        console.log(i);
       
// }
//   function greet(){
//        console.log("hello");   
//   }
//   greet()

// function greet(){
//        console.log(2**2);
// }
// greet()

// function isEven(Number){
//    if (Number % 2==0){
//          return true;
//    }else{
//        return false;
//    }
// }
// console.log(isEven(14));


// function sum(A,B){
//   return A + B;
// }
// console.log(sum( 4,5));


// function factore(n){
//        return n % 2;
// }
// console.log(factore(5));


// let sum = function(a , b){
//        return a + b;
// }
// console.log(sum(4,5));


// let sum = (n)=>{
//        return n *n
// }
// console.log(sum(4));


// let user = {
//        name: "karuna",
//        age : 18
// }
// // delete user.age
// console.log(user);



// let user = {
//        name :"karuna",
//        age : 18
// }
//   delete user.name
//  console.log(user);
 

// var vegitable = {
//        veg1 : "mango",
//        veg2 : "banana"
// }
// var vegetable1 = vegitable.veg1;
// var vegetable2 = vegitable.veg2
// console.log(vegetable1);
// console.log(vegetable2);


// let myDetails = {
//        "name" : "karuna",
//        "secondName":"santosh",
//        "lastName":"kumawat"
// }
// myDetails.name = "bhura"
// console.log(`${myDetails.name} ${myDetails.secondName} ${myDetails.lastName}`);

// console.log(myDetails.name);

// let myDetails = {
//        "name"  :"karuna" ,
//        "age" : "18"
// }
// console.log(myDetails . hasOwnPropoerty("age"));


// let  cars =["maruti","bmw"];
// for(let car in cars){
//        console.log(car);
       
// }


// let n = 5;
// let squr = {};
// for(let i = 1; i< n ;i++){
//        squr[i] = i * i
// }
// console.log(squr);

//  let arr = [ "apple","mango"]
//   arr.push = ["orange"]
//   console.log(arr);
  
                         //?push Method
//  let arr = [1, 2, 3];
// arr.push(4);  
// console.log(arr); 

                           //?pop Method
// let arr = [1,2,3]
// arr.pop()
// console.log(arr);

                          //?Shift
// let arr = [1,2,3,4]
// arr.shift(1)
// console.log(arr);

                           //?unShift
// let arr = [1,2,3,4]
// arr.unshift("new")
// console.log(arr);

                         //?concat
// let arr1 = [1,2]
// let arr2 = [3,4]
// let result = arr1.concat(arr2)
// console.log(result);
 
                    //?Slice
// let arr = [1,2,3,4,5,6]
// console.log(arr.slice(1, 4));

                  //?indexOf
// let arr = [1,2,4,6]
// console.log(arr.indexOf(1));

                   //?include
// let arr = [1,2,3,45]
// console.log(arr.includes(45));

                    //?forEach
// let arr = [ 1,2,3,4]
// arr.forEach(num => console.log(num * 2));

                     //?map
// let arr = [1,2,3]
// let result = arr.map(num => num *2)
// console.log(result);
 
                     //?Filter
// let arr = [1,5,14]
// let result = arr.filter(num=> num > 12)
// console.log(result);


                     //?reduce
// let arr = [1,2,3,4,5,]
// let sum = arr.reduce((acc,curr)=> acc + curr,0)
// console.log(sum);

                  //?splice
// let arr = [1,2,3,4]
// console.log(arr.splice(1,2));


// let fruit = ["apple", "mango"]
// fruit.splice(1,0,"orange", "banana")
// console.log(fruit);

const input = require('readline-sync');
const num1 = parseInt(input.question("Enter a number: "));
let operator = input.question("Enter a opeartor (+, -, *, / ):")
let num2 = input.question("Enter a Second number:")

const result = calculator(num1, num2, operator);

console.log("Result:",result);