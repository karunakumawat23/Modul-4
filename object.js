//!In two ways we can access properties of object i.e.,** dot notation (.)** andbracket notation ([ ]), similar to an array.
//!Here is a sample of using dot notation (.) to read an object's property:

// var vegetables = {
//    veg1:"potato",
//    veg2:"brinjal",
//    veg3:"bottle gourd"
// }

// var vegetable1= vegetables.veg1;
// var vegetable2= vegetables.veg2;
// var vegetable3= vegetables.veg3;

// console.log(vegetable1);
// console.log(vegetable2);
// console.log(vegetable3);

// var myDetails ={
//     "firstName" : "karuna",
//     "secondName": "Santosh",
//     "lastName": "Kumawat"

// }
// console.log(`${myDetails.firstName} ${myDetails.secondName} ${myDetails.lastName}`);

// console.log(myDetails["firstName"]);
// console.log(myDetails["secondName"]);
// console.log(myDetails["lastName"]);

//                 //!updet a property
// var myHouse = {
//     "name": "mannat",
//     "city": "ujjain",
//     "owner": "saipalavi",
//     "Colour":"pink"
// }
//    myHouse.name = "kumawat"
//    console.log(myHouse);
//!Add new property
// var myHouse = {
//     "name": "mannat",
//     "city": "ujjain",
//     "owner": "saipalavi",
//     "Colour":"pink"
// }
//    myHouse.isGood = true;
//    console.log(myHouse);

//! delite property
// var myHouse = {
//     "name": "mannat",
//     "city": "ujjain",
//     "owner": "saipalavi",
//     "Colour":"pink"
// }
//    delete myHouse.isGood
//       console.log(myHouse);

//!check property is there or not

// var myDetails={
//    "name":"kumar",
//    "age":24
// }
// console.log(myDetails.hasOwnProperty("age"));

// //!loops over in object
// var cars = ["Maruti", "Mercedes", "BMW"];
// for (let car in cars){
// console.log(car);
// }

//             //!Write a programme to generate and print a dictionary that contains a number (between 1 and n) in the form (x, x*x).
// //!Sample input (n = 5) :Output : {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}.

//  let n = 5;
//  let squr = {};
//  for(let i= 1; i < n ; i++){
//     squr[i]= i *i

//  }
//  console.log(squr);

//!Write a program where it will combine given objects and give the result in 1 object, if it has the same properties add the values of it.
//!Example :
//!Input :
//!var dic1={1:10, 2:20}
//!var dic2={3:30,2:40}
//!var dic3={5:50,6:60}
//!Output :
//!{1: 10, 2: 60, 3: 30, 5: 50, 6: 60}

// var dic1={1:10, 2:20};
// var dic2={3:30,2:40};
// var dic3={5:50,6:60};
// for(i in dic1){
//     for(j in dic2){
//         if(i === j){
//             dic3 = dic1+ dic2;
//         }else{
//             dic3[i]= dic1[i]
//             dic3[j] = dic2[j]
//         }
//     }
// }console.log(dic3);

//!write a program to take 1 input and check whether given input exists in our object or not, if it exists print exists or else prints not exist.
// Example :
// dict={“name”:”Raju”, “marks”:56}
// if input is “name” then output will be “exist”
// // If input is “class” then output will be “not exists”

// var readline = require('readline-sync');
// let n =readline.question('Enter the property name:');
// let dict={"name":"Raju", "marks":56}
// for (i in dict){
// if (i==n){
//   console.log("exists");
//   break
// }else{
//   console.log("not exist");
//   break
// }}
//!Write a program that calculates the sum of the values of an object.
// const person =  {
//   name: "Karuna",
//   age: 18,
//   isStudent: true,
//   "is absent" : false
// };

// delete person["is absent"] ;
// console.log(person);

// person.city = "Ujjain";

// let person = [2, 34, 45, 50];
// person[1] = 100;

// delete person["is absent"]
// person.isStudent = false;
// person.friends = ["Priyanshi", "Aarushi"]

// console.log(person.age);

// const obj={
//   name : "karuna",
//   age : 18,
//   city: "ujjain"
// }

//   delete obj.name;

// Object literal
// const person = {
//   name: "Karuna",
//   age: 18,
//   favoriteColor: "Pink"
// };

// // /adding
// person.friends = ["Arushi", "Sakshi", "Mitali", "Vishakha"];

// // update
// person.name = "Bhura";

// // delete
// delete person.favoriteColor;

// // accessing
// console.log(person.city);

1; //!Accessing Object Properties
//?You can access an object’s properties using either dot notation or bracket notation

// const object = {
//   name : "karuna",
//   age : 18
// }
// console.log(object.name);
// console.log(object["name"]);

2; //!Modifying Object Properties
//?Properties in an object can be modified by reassigning their values.

// let object = {
//   city : "ujjain",
//   fevFood : "jalebi"

// }
//  object.city = "dewas"

// console.log(object);
// // object.city = "dewas"
// // console.log(object.city);

3; //!. Adding Properties to an Object
// //?You can dynamically add new properties to an object using dot or bracket notation
//   let obj ={
//     colour : "pink",
//   }
//   obj.frnd =[ "tanu"]
//   console.log(obj);

4; //! Removing Properties from an Object
//?The delete operator removes properties from an object.

// let obj = {
//   name : "pikku",
//   colour:"black"
// }
// delete obj.colour
// console.log(obj);

5; //!. Checking if a Property Exists
//?You can check if an object has a property using the in operator or hasOwnProperty() method.

// const obj = {
//   colour : "pink"
// }
//  console.log("colour" in obj);
//  console.log("name" in obj);
// console.log(obj.hasOwnProperty("colour"));
// console.log(obj.length);

//!6. Iterating Through Object Properties
//?Use for...in loop to iterate through the properties of an object.
// const obj = {
//   name: "mansi",
//   age: 17,
// };
// for (let key in obj) {
//   console.log(obj[key]);
// }

//!7. Merging Objects
//?Objects can be merged using Object.assign() or the spread syntax { ...obj1, ...obj2 }.

// let obj1 = {name:"karuna"}
// let obj2 = {age: 17}
// let obj3 = { obj1 , obj2}
// console.log(obj3);

//!8. Object Length
//?You can find the number of properties in an object using Object.keys().
// const obj = {
//   name : "sorabh",
//   age: 23,
//   city : "Ujjain",
//   village: "Khajuriya"
// }
// console.log(obj);
// console.log(Object .keys(obj).length);

// let temp = 70;
// if(temp > 37){
//   console.log(" fiver");
// }else if(temp === 37){
//   console.log("border line");
// }else{
//   console.log("normal");

// // }

// const object = {
//   name: "karuna",
//   age: 18,
//   city: "ujjain",
// };
// object.gender = "female";
// delete object.city
// console.log(object);
// console.log("age" in object);
// console.log(object.hasOwnProperty("age"));

// console.log(object.name);
// console.log(object["name"]);

//  function jijaDi(object) {
//     for(let key in object){
//       console.log(key +":" + object[key]);
//     }
// }
// jijaDi({
//    name : "karuna",
//    age: 17
// })

// const car = {
//     "model" : "suzuki",
//     "year" : 1999,
//     start : function () {
//       return "car is starting..."
//     },
//     stop : function () {
//         return "car is stoping..."
//     },
//     isOn : true,
// }

// console.log(car.start());

// const student = {
//   name: "mansi",
//   address:"Ujjain",
//   marks:{
//     math : 70,
//     science: 78,
//     english:90
//   }

// }
// for(let key in student){
//   console.log( key , student[key]);
// }
// console.log(student.marks.science);
// console.log(Object.keys(student));
// console.log(Object.values(student));
// console.log(Object.entries(student));

// function isObject(value){
//   let output = ""
//   if(typeof value === "object" && value !== null){
//       for(let key in value){
//         output += `${key} : ${value[key]} \n`;
//       }
//       output = output.slice(0, output.length-2)
//   }

//   return output;
// // }
// console.log(isObject({
//   name: "kiran",
//   age: 17
// }));

// let salerie = {
//   john : 100,
//   Amm : 160,
//   pete : 130
// }
//   let sum = 0;
//   for(let key in salerie){
//     sum += salerie[key]
//   }
//     console.log(sum);

//  const vegitable = {
//    vg1 : "brocly",
//    vg2 : "karela"
//  }
//   console.log(vegitable.vg1);

//!Write a program that removes the first key and value of a nested object.
//  const myDict = {
//    1 : "Navgurukul",
//    2 : "In",
//    3 : {
//     a : "Welcome",
//     b : "To",
//     c : "Pune"
//    }
//  }
// for(i  in myDict){
//   if((typeof myDict[i])=== "object"){
//     delete myDict[i]['a']
//   }
// }
// console.log(myDict);

//!Take two lists and make an object, 1st list elements be as keys, and 2nd lists elements as values.
// const list1 = ["num1","num2","num3"]
// const list2 = [1,2,3]
//  const n = {}
//  for(i in list2){
//     n [list1[i]]=list2[i]
//  }

// console.log(n);

//!Take 1 list and have some objects inside it as sample data given below, and create a new list with unique values and console the unique values list.
// const list =[{"first":"1"},{"second": "2"},{"third": "1"},{"four": "5"},{"five":"5"},{"six":"9"},{"seven":"7"}]
// let unique_list= [];
// for(i of list){
//   for(j in i){
//    if(!unique_list.includes( i[j])){
//     unique_list.push(i[j]);
//    }
//   }
// }
// console.log(unique_list);

//!Take 10 student inputs and marks and save them in an object.
// var readline = require('readline-sync');
// var students={}
// for (let step = 0; step <10; step++){
//    var name =readline.question("Enter your name:");
//    var marks=readline.questionInt("Enter the marks");
//    students[name]=marks;
// }
// console.log(students);

//!You need to count the number of occurrences of each unique character of a word "MISSISSIPPI" and store them in an object in key, value pairs.

// const list1=[]
// const word="MISSISSIPPI"
// let output={}
// for (var i of word) {
//       if(list1.includes(i)){
//        output[i]=output[i]+1

//   }else{
//        list1.push(i);
//        output[i]=1;
//   }
// }
// console.log(output);

//!Count the values of an object property; mostly they contain lists as values.
//  const list = {
//    'Alex': ['subj1', 'subj2', 'subj3'],
//    'David': ['subj1', 'subj2']
//  }
//    var count= 0;
//    for(i in list){
//     for(a in list[i]){
//       count++;
//     }
//    }
//    console.log(count);


//!Write a programme to find the 3 maximum values of an object and print them.
// var my_dict = { a: 50, b: 58, c: 56, d: 40, e: 100, f: 20 };
//     let values = Object.values(my_dict);
//    values.sort((a, b) => b - a);
//     let top3 = values.slice(0, 3);
//   console.log(top3);


// const student = {
//     name : "karuna",
//     age : 18,
//     arr:["name", "age"]
// }
// student.course=["sop","sob","sosc"]
// student.age = 19
// const students1=Object.assign({},student)
// console.log(Object.entries(student))
// console.log(student.hasOwnProperty());


// object method
//  

// let person = {
//     name: "karuna",
//     age: 19,
//     city : "ujjain"
//   }
//   console.log(Object.keys(person));
  
//   let person = {
//     name: "karuna",
//     age: 19,
//     city : "ujjain"
//   }
//   console.log(Object.values(person));
  

// let car = {
//   brand: "Tata",
//   start: function() {
//     console.log("Car started");
//   }
// };
// car.start();


// let car = {
//   brand: "Tata",
//   start() {
//     console.log("Car started");
//   }
// };
// car.start();


// let  user = {
//     name : "karuna",
//     age : 19,
//     city : "ujjain"
// }
//  console.log(Object.entries(user));
 
//  let animal = { eats: true };
// let dog = Object.create(animal);
// console.log(dog.eats); 


let ba = {
    a : 12,
    b : "tanu"
}
console.log();

