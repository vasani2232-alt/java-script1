//print 1 to 5
// for (let i = 1; i <= 5; i++){//var is a global variable
//     console.log("i = ", i);
// }
// console.log(i);

// let i = 1;
// while(i <= 5){
//     console.log("i=", i);
//     i++;
// }

// let i = 1;
// do{
//     console.log("i=",i);
//     i++;
// }while(i <= 5);

//for-of loop
// let str = "javascript";

// let size = 0;
// for(let val of str){ //iterator -> characters
//     console.log("val=" , val);
//     size++;
// }

// console.log("String size = ", size);

//for in loop
// let student = {
//     name: "vidhi vasani",
//     age: 19,
//     cgpa: 7.5,
//     ispass: true
// };
// for(let key in student){
//     console.log("key = ", key, " value=", student[key]);
// }

//calculate sum 1 to n
// let sum = 0;
// let n = 7;
// for(let i=1; i<=n; i++){
//     sum = sum + i;
// }
// console.log("sum = ", sum);
// console.log("loop has ended");

//practice q1
// for(let num = 0; num <= 100; num++){
//     if(num%2 !== 0){
//     console.log("num =", num);
//     }
// }
//practice q2
// let gameNum = 28;
// let userNum = prompt("Guess the game number:");

// while(userNum != gameNum){
//     userNum = prompt("You entered wrong number , guess again:");

// }
// console.log("Congratualtions, you enterd the right number");
// String
// let str = "Helloworld";
// console.log(str[0]);
// let obj = {
//     item: "pen",
//     price: 10,
// };
// let output = `the cost of ${obj.item} is ${obj.price} ruppes`;
// console.log(output);
// console.log("The cost of", obj.item, "is", obj.price, "ruppes")

//Template Literals
// let specialString = `This is a template literal ${1 + 2 + 3}`;
// console.log(specialString);

//UPPERCASE AND LOWER CASE
// let str = "Helloworld";
// str = str.toLowerCase();
// console.log(str);

//STRING TRIM
// let str = "   Hello world  JS";
// console.log(str.trim());

//STRING SLICE
// let str = "hello";
// console.log(str.slice(0, 3));

//STRING CONCATE
// let str1 = "Hello";
// let str2 = "world";
// let res = "i am learning coding from" + str1 + str2;//str2.concat(str1);
// console.log(res);

//REPLACE METHOD
// let str = "hellololo";
// console.log(str.replaceAll("lo", "p"));
// let str = "Ilovejs";
// str = str.replace("I", "S");
// console.log(str);

//practice que
let fullName = prompt("Enter your fullname without spaces");

let username = "@" + fullName + fullName.length;
console.log(username);
