//!Think about a list of your favourite things.
//!For example,
//!your mother’s name, Ramani
//!Your favourite colour, Black
//!Your favourite number, 1
//!Your birthdate, Jan 2, 1996

// const { useLayoutEffect } = require("react");

// let myFavouriteThings= ["Raman","black","1","1998"]
// console.log(myFavouriteThings);
// console.log(myFavouriteThings[1]);


//?creat an array
//  let fruits = ["apple", "banana","mango"]
//  console.log(fruits.push(1));
//  console.log(fruits);
 

// let myFavouriteThings = ["manju",'pink',6, "23 nov 2006"]
// console.log(myFavouriteThings);
// console.log(myFavouriteThings[3]);


// let myFavouriteFood = ["mango", "graps","apple"]
// console.log(myFavouriteFood.pop());


// //!Add “Basketball” in the beginning of the array?
// let myFavouriteGames = ["Chess", "Ludo", "Badminton"];
// myFavouriteGames.unshift("Basketball");
// myFavouriteGames.pop("Badminton")
// console.log(myFavouriteGames);

// //! what will be the output
// let myFavouriteGames = ["chess", "Ludo", "Badminton"];
// console.log(myFavouriteGames[2]);

// //!You have to make one program where it will take any array and it will check how many elements are there in the array, at last will check the length of the array, it is like length property , we have the length property to find length, but we won’t use that here?
// var numbers=[50, 40, 23, 70, 56, 12, 5, 10, 7]
// console.log(numbers.length);


//!Write the program, to find the max element of the array,and console it.
//?var numbers=[50, 40, 23, 70, 56, 12, 5, 10, 7]

// let num = [50, 40, 23, 70, 56, 12, 5, 10, 7];
// let max = num[0];

// for(let i = 0; i < num.length;i++){
//     if(num[i]> max){
//         max = num[i]
//     }
// }
// console.log(max);

//!Write a program to check the second max of the array, and console it.
// var numbers = [50, 40, 23, 70, 56, 12, 5, 10, 7];

// let max = -Infinity;
// let secondMax = -Infinity;

// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] > max) {
//         secondMax = max;
//         max = numbers[i];
//     } else if (numbers[i] > secondMax && numbers[i] < max) {
//         secondMax = numbers[i];
//     }
// }

// console.log(secondMax); 


//!Write a program to reverse the element of the array.
// var numbers=[50, 40, 23, 70, 56, 12, 5, 10, 7];
// var reversedArray=[]
// for(var i = numbers.length-1; i>=0;i--){
//    reversedArray.push(numbers[i])
// }
// console.log(reversedArray);  

//!Palindrome is the string or number if we reverse it will be same as number or string. 
// var Name = ['m', 'a', 'l', 'a', 'y', 'a', 'l', 'a', 'm'];
// var new_array = [];
// for (var i = Name.length - 1; i >= 0; i--) {
//   new_array.push(Name[i]);
// }
// var count = 0;
// for (var j = 0; j < Name.length; j++) {
//   if (Name[j] === new_array[j]) {
//     count++;
//   }
// }
// if (count === Name.length) {
//   console.log("It is a Palindrome ✅");
// } else {
//   console.log("It is NOT a Palindrome ❌");
// }

//!Given two arrays, find which numbers are not present in the second array.
//?var list1 = [1,2,3,4,5,6]
//?var list2 = [2,3,1,0,6,7]
// let list1 = [1,2,3,4,5,6];
// let list2 = [2,3,1,0,6,7];
// Element = [];
// for(let i of list1){
//  if(!list2.includes(i)){
//     Element.push(i)
//  }
// }
// console.log(Element);

//!See this list:
//!marks = [[78, 76, 94, 86, 88],[91, 71, 98, 65, 76],[95, 45, 78, 52, 49]]
//?Think that this is marks of some students from last 3 years, you need to calculate the marks of all subjects.
//?For the above given list the total sum is- 1142.

// let marks = [
//     [78, 76, 94, 86, 88]
//    [91, 71, 98, 65, 76]
//    [95, 45, 78, 52, 49]
//  ]
// let sum = 0;
// for(let i of marks){
//     for(let j of i){
//         sum+= j
//     }
// }
// console.log(sum);

//!hen we have to take last element of array we can use length-
//  let numbers=[50, 40, 23, 70, 56, 12, 5, 10, 7];
//  let reversedArray = [];
//  for(let i = numbers.length-1;i >= 0; i--){
//     reversedArray.push(numbers[i])
//  }
//  console.log(reversedArray);
 
//!Write a program to count how many odd numbers are there and how many even numbers are there in a given list.
// var elements = [23, 14, 56, 12, 19, 9, 15, 25, 31, 42, 43];
 
// var odd_numbers=0;
// var even_numbers=0;
// for(var i of elements){
//    if(i%2 ===0){
//        even_numbers+=1
//    }
//    else{
//        odd_numbers+=1
//    }
// }
// console.log(odd_numbers);
// console.log(even_numbers);


//!Write a program to console the sum of odd numbers and sum of even numbers from a given list.

// let elements = [23, 14, 56, 12, 19, 9, 15, 25, 31, 42, 43];
// let sum_even_number = 0;
// let sum_odd_number = 0 ;

// for(let i of elements){
//     if(i % 2== 0){
//         sum_even_number+= i
//     }else{
//         sum_odd_number+= i
//     }
// }
// console.log(sum_even_number);
// console.log(sum_odd_number);

//!Write a program to console the average of sum of odd and even numbers.
// let elements = [23, 14, 56, 12, 19, 9, 15, 25, 31, 42, 43];
// let sum_even_number = 0;
// let sum_odd_number = 0 ;

// for(let i of elements){
//     if(i % 2== 0){
//         sum_even_number+= i
//     }else{
//         sum_odd_number+= i
//     }
// }
// console.log(sum_even_number + sum_odd_number/2);


//!Write a program where it will console these 3 parameters for odd and even numbers.
//?count
//?sum
// var elements = [23, 14, 56, 12, 19, 9, 15, 25, 31, 42, 43]
// var count_odd_numbers=0;
// var sum_odd_numbers=0;
// var sum_even_numbers=0;
// var count_even_numbers=0;
// for(var i of elements){
//    if(i%2 ===0){
//        sum_even_numbers+=i;
//        count_even_numb
// //?averageers+=1;
//    }
//    else{
//        sum_odd_numbers+=i;
//        count_odd_numbers+=1;
//    }
// }
// console.log((sum_even_numbers+sum_odd_numbers)/2);
// console.log(count_odd_numbers);
// console.log(count_even_numbers);
// console.log(sum_odd_numbers);
// console.log(sum_even_numbers);

//! var kitnapaisahai = [3000, 600000, 324990909, 90990900, 30000, 5600000, 690909090, 31010101, 532010, 510, 4100]
//! Who has the more than 1 crore or equal to 1 crore called Crorepati hain.
//!Who has the more than 1 lakh or equal to 1 lakh called Lakhpati hain.
//!Who has less than 1 lakh they are called as Dilwale hain.
//! You have to print Count of crorepati, Count of lakhpati, Count of Dilwale
//?Output:
//?Crorepati hai
//? Lakhpati hai
//? Dilwale hai
// //*answer
// let kitna_paisa_hai = [3000, 600000, 324990909, 90990900, 30000, 5600000, 690909090, 31010101, 532010, 510, 4100]
// let count_of_crorepati = 0;
// let count_of_lakhpati = 0;
// let count_of_dilwale = 0;
// for (let i of kitna_paisa_hai) {
//     if (i >= 10000000) {
//         count_of_crorepati++;
//     } else if (i >= 100000) {
//         count_of_lakhpati++;
//     } else {
//         count_of_dilwale++;
//     }
// }
// if (count_of_crorepati > 0) {
//     console.log("Crorepati");
// }
// if (count_of_lakhpati > 0) {
//     console.log("Lakhpati");
// }
// if (count_of_dilwale > 0) {
//     console.log("Dilwale");
// }

// let element = [1,2,3,4,5];
// let even_number = []
// for(let  i of element){
//     if( i % 2 == 0){
//         even_number.push(i*i);
//     }
// }
// console.log(even_number);

// let arr = ["jija","mango","mansi"];
// let reverce = []
// for(let i of arr){
//     let str = [];

//     for(let j of i ){
//         console.log(j, i,j)
//         str.unshift(j);
//     }
//     reverce.push(str.join(""));

// }
// console.log(reverce);
// let arr2 = [10, 20, 30, 40, 50];
// arr2.splice(2,1,200);
// arr2.pop(1)
// arr2.push(1)

// console.log(arr2);

//!Count of the elements that is repeated in a list.
//?var char_list = ["a", "n", "t", "a", "a", "t", "n", "n", "a", "x", "u", "g", "a", "x", "a"]

// char_list = ["a", "n", "t", "a", "a", "t", "n", "n", "a", "x", "u", "g", "a", "x", "a"]
 
// uniques=[]
// for(var i of char_list){
//    if(!uniques.includes(i)){
//        uniques.push(i)
//    }
// }
// console.log(uniques);
 
// for(var j of uniques){
//    count=0
//    for(var k of char_list){
//        if (j === k){
//            count+=1
//        }
//    }
//    console.log(j,count," times");
// }

//!Remove the duplicates and put them in a separate list
// var number_list= [19, 17, 12, 17, 17, 18, 10, 17, 14, 12, 19, 17, 12, 13, 11]
// uniques=[]
// duplicates=[]
// for(var i of number_list){
//   if(!uniques.includes(i)){
//       uniques.push(i)
//   }
// }
 
// for(var j of uniques){
//   count=0
//   for(var k of number_list){
//       if (j === k){
//           count+=1
//       }
//   }
//  if(count >1){
//    duplicates.push(j);
//  };
// }
 
// console.log(duplicates);

//!var mainStr = "the quick brown fox jumped over the lazy dog. the dog slept over the verandah."
//!subStr = "over"
//!You need to remove the all occurrences of subStr in mainStr and give the output
//!Output: the quick brown fox jumped the lazy dog. The dog slept on the verandah.
// var mainStr = "the quick brown fox jumped over the lazy dog. the dog slept over the verandah."
// var subStr = "over";
 
// var c = mainStr.split(" ");
// output="";
// for(var i of c){
//    output=output+i+" "
// }
// console.log(output);

 
                                  //? Array Methads /?
//!Declaration
// let arr = new Array();
// let arr1 = [];
// let arr2 = [10, 20, 30, 40, 50];
// arr2.splice(2,1);
// arr2.pop(1)
// arr2.push(1)

// console.log(arr2);


// let fruits = ["Apple","Mango","Graps"]
// fruits[1]= "orange"   //*replace methad
// fruits[3] = "banana"  //*add methad
// console.log(fruits.length);  //*length methad

// let name = ["karuna", "mansi"];
//  name.push("kumawat")
//  name.pop()
//  name.unshift("priya")
//  name.shift()
//  console.log(name);
//  const arr = ["karuna", 21 ,43,45,78,65,64]
// arr.splice(1, 0 ,"kumawat")
//   console.log(arr);

  
//  let arr = [ 2,3,4,5,6];
//  let ansArray = arr.map((number)=>{
//     return number * number
//     return number  = 1
//  })
// console.log(ansArray);

// let arr = [ 10 ,20 ,30];
// arr.map((number, index)=>{
//     // console.log(number * number);
//     console.log(index);
    
    
// })
                   //*sort methad 
// let arr = [9 ,1 , 7,4,2,8]
// arr.sort((A , b )=> b- A);
// console.log(arr);
// console.log(arr.indexOf(2));


// let number = [ 1,23,45,10];
// let result = number.find(number => number >10)
// console.log(result);

// let user = {
//     name1 : "karuna",
//     name2 : "priyanshi",
//     name3 : "pooja"
// }
// // let result = Object.values(user).find(name => name === "priyanshi")
// let result = Object.values(user).find(([key,values])=> values ==="priyanshi")
// console.log(result);


// let now = new date ("23 - 11- 2006");
// console.log("Year:", now);

// let now = new Date("2006-11-23");
// console.log("Year:", now.getFullYear()); 

// let now = new Date();
// let hours = now.getHours();
// let minutes = now.getMinutes();
// let seconds = now.getSeconds();
// console.log(`current Time : ${hours}: ${minutes}: ${seconds}:` );


// let now = new Date();
// console.log(now.toString());
// // console.log(now.toDateString());
// console.log(now.toLocaleDateString());
// console.log(now.toLocaleString());
// console.log(now.getMonth());
// console.log(now.setMinutes());
// console.log(now.getSeconds());

// let myDate =  new Date(2023 , 1 ,23 , 5,3);
// console.log(myDate.toLocaleString());


// let myTimeStamp = Date.now();
// console.log(myTimeStamp);


// let newDate = new Date();
// console.log(newDate.getMonth());
// console.log(newDate.getDate());
// console.log(newDate.getDay());
// console.log(newDate.getFullYear());
// console.log(newDate.getTimezoneOffset());



// let arr =[ 1,2,3]
// arr.push(4);
// console.log(arr);



// let arr1= [1,2,3,4,5,6]
// arr1.pop(4)
// console.log(arr1);


// let arr =[2,3,4]
// arr.shift()
// console.log(arr);

// let arr = [1,2,3,4,5];
// arr.unshift(11)
// console.log(arr);

// let a = [1,2];
//   b = [3,4];
// let result = a.concat(b)
// // console.log(result);

// let year = 2020;

// if(year === 2015){
//     console.log(`Yes, In 2015, ECMAScript-2015 specification published.`);
// }else{
//     console.log(`No, In ${year}, ECMAScript-2015 specification published.`);
// }
 

// let value = "What's the “official” name of JavaScript?"
// if( value == "ECMAScript"){
//     console.log("Right");   
// }else{
//     console.log("You don't know? “ECMAScript”!");
    
// }

// let a = 3;
// let b = 4;
// let result =  (a + b < 4)? 'Below' : 'Over';
// console.log(result);


