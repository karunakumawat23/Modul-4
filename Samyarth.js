//               //?Reversed number

// let arr = [1,2,3,4,5]
// let start = 0;
// let end = arr.length-1;

// while(start < end){
//     let temp = arr[start]
//     arr[start]= arr[end]
//     arr[end] = temp

//     start++;
//     end--;
// }
//   console.log(arr);
  


              //?Fibonacci number
//   function fibonacciSeries(n) {
//     let series = [];
//     let a = 0, b = 1;

//     series.push(a);
//     if (n > 0) series.push(b);

//     for (let i = 2; i <= n; i++) {
//         let c = a + b;
//         series.push(c);
//         a = b;
//         b = c;
//     }
//       console.log(series.join(", "));
// }

// fibonacciSeries(10);


                 //? Function to find GCD of two numbers
// function gcd(a, b) {
//     while (b !== 0) {
//         let temp = b;
//         b = a % b;
//         a = temp;
//     }
//     return a;
// }
// let num1 = 36;
// let num2 = 60;
// console.log(gcd(num1, num2));


       //?function to check perfect number
// function isPerfectNumber(n) {
//     let sum = 0;
//     for (let i = 1; i < n; i++) {
//         if (n % i === 0) {
//             sum += i; 
//         }
//     }
//     if (sum === n) {
//         console.log(n, "is a Perfect Number");
//     } else {
//         console.log(n, "is NOT a Perfect Number");
//     }
// }
// isPerfectNumber(28);  
// isPerfectNumber(12);  
  

                   //? Palindrome Number
// let str = "mam";
// let reversed = "";

// for (let i = str.length - 1; i >= 0; i--) {
//     reversed += str[i];
// }
//  console.log(reversed);
// if (str === reversed) {
//     console.log(str);
// } else {
//     console.log(str);
// }


              //?Leap year
// function isLeapYear(year) {
//     if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//         console.log(year + " is a Leap Year");
//     } else {
//         console.log(year + " is NOT a Leap Year");
//     }
// }
// isLeapYear(2025);  
// isLeapYear(1900);  
// isLeapYear(2000); 

                        //? NoN-repeating
  function findNonRepeatingChars(str) {
    let freq = {};
 for (let char of str) {
        freq[char] = (freq[char] || 0) + 1;
    }
  let result = [];
    for (let char in freq) {
        if (freq[char] === 1) {
            result.push(char);
        }
    }

    console.log("Non-repeating characters:", result.join(", "));
}
findNonRepeatingChars("swiss");
