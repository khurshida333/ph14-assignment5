const firstName = 'Ananta'; 
const lastName = 'Jalil'; 
const fullName = firstName + lastName; 
// console.log(fullName); 
const numberString1 = '20';            //20
const numberString2 = '20.6';          //20.6 
const numberString3 = 'tamanna';       //NaN == Not A Number.
const numberString4 = '2026tamanna';   //2026
const numberString5 = 'tamanna2026';   //NaN

const number1 = parseInt(numberString1) 
const number2 = parseFloat(numberString2);
const number3 = parseFloat(numberString3);
const number4 = parseFloat(numberString4);
const number5 = parseFloat(numberString5);

//console.log(typeof number1); 
//console.log(typeof number2); 
//console.log(typeof number3); 

//console.log(number1);  
//console.log(number2);  
//console.log(number3);  
//console.log(number4);  
//console.log(number5);  


const firstNumber = 0.1; 
const secondNumber = 0.2; 
const total = firstNumber + secondNumber; //0.30000000000000004
const totalTwoDecimal = total.toFixed(2); //0.30
const totalFourDecimal = total.toFixed(4); //0.3000
const totalTwoDecimalNumber = parseFloat(totalTwoDecimal); //0.3

//console.log(total);
//console.log(totalTwoDecimal);
//console.log(totalFourDecimal);
//console.log(totalTwoDecimalNumber);

//js addition:
var onionPrice = 20; 
var eggPrice = 10; 
var totalPrice = onionPrice + eggPrice; //30

//console.log(totalPrice);

//js substraction:
var onionPrice = 20; 
var eggPrice = 10; 
var totalPrice = onionPrice - eggPrice; //10

//console.log(totalPrice);

//js mulplication:
var onionPrice = 20; 
var eggPrice = 10; 
var totalPrice = onionPrice * eggPrice; //200

//console.log(totalPrice);

//js division:
var onionPrice = 20;
var eggPrice = 10; 
var totalPrice = onionPrice / eggPrice; //2

//console.log(totalPrice);

//Modulus Operator:
// the modulo operation returns the remainder of a division
var num1 = 5; 
var num2 = 2; 
var result = num1 % num2; //1

// console.log(result);


//task-1
// console.log("Hello JavaScript!");
// console.log("My name is Khurshida.");
// console.log("I am excited to become a Web Developer.");

//task 2
let nm1 = 25;
let nm2 = 10;
let add = nm1 + nm2;
let sub = nm1 - nm2;
let mul = nm1 * nm2;
let div = nm1 / nm2;
let mod = nm1 % nm2;

// console.log("Addition: "+ add);
// console.log("Substraction: "+ sub);
// console.log("Multiplication: "+ mul);
// console.log("Division: "+ div);
// console.log("Modulus: "+ mod);

//task-3
let studentName = "GALIB";
let age = 16;
let country = "Bangladesh";
let isStudent = true;

// console.log("Student Name: "+ studentName);
// console.log("Age: "+ age);
// console.log("Country: "+ country);
// console.log("Is Student: "+ isStudent);

//task-4
let a = 100;
let b = "Programming";
let c = true;
let d = false;
let e = 3.1216;

let aType = typeof(a);
let bType = typeof(b);
let cType = typeof(c);
let dType = typeof(d);
let eType = typeof(e);

// console.log("a: " + aType);
// console.log("b: " + bType);
// console.log("c: " + cType);
// console.log("d: " + dType);
// console.log("e: " + eType);

//task-5
//task-6
let myName = "Alex!";
let myAge = 20;
let favoriteFood = "Pizza";
let favoriteLanguage = "JavaSript";
let lovesCoding = true;


// console.log("Hello!");
// console.log("My name is " + myName + ".");
// console.log("I am " + myAge + " years old" + ".");
// console.log("My favorite food is " + favoriteFood + ".");
// console.log("My favorite programming language is " + "JavaScript" + ".");
// console.log("I love coding: "+ lovesCoding);

//task-7
let myNum1 = 50;
let myNum2 = 8;

let myadd = myNum1 + myNum2;
let mysub = myNum1 - myNum2;
let mymul = myNum1 * myNum2;
let mydiv = myNum1 / myNum2;
let mymod = myNum1 % myNum2;


// console.log("Number 1: " + myNum1);
// console.log("Number 2: " + myNum2 + "\n\n");
// console.log("Addition: " + myadd);
// console.log("Substraction: " + mysub);
// console.log("Multiplication: " + mymul);
// console.log("Division: " + mydiv);
// console.log("Modulus: " + mymod);


//task-8(short hand operators)
let score = 50;

let after_adding_10 = score += 10; // equivalent to score = score + 10
let after_subtracting_5 = score -= 5;  // equivalent to score = score - 5
let after_multiplying_2 = score *= 2;  // equivalent to score = score * 2
let after_dividing_5 = score /= 5;  // equivalent to score = score / 2
let after_modulus_4 = score %= 4;  // equivalent to score = score % 3

// console.log("After += 10: " + after_adding_10);
// console.log("After -= 5: " + after_subtracting_5);
// console.log("After *= 2: " + after_multiplying_2);
// console.log("After /= 5: " + after_dividing_5);
// console.log("After %= 4: " + after_modulus_4);

//task-9(Mini Coding Challenge)
let price = 200;
let quantity = 3;
let discount = 10; // 10% discount

let total_rice = price * quantity;
let discountAmount = (total_rice * discount) / 100;
let finalPrice = total_rice - discountAmount;

// console.log("Total Price: " + total_rice);
// console.log("Discount Amount: " + discountAmount);
// console.log("Final Price: " + finalPrice);

//task-10(quizz)
let x=20;
let y=5;
console.log(x+y); // 25

let language = "JavaScript";
console.log(typeof language); // string

let isOnline = false;
console.log(typeof isOnline); // boolean

let num = 10;
num += 5;
console.log(num); // 15

let qfive = 30;
let qfiveb = 7;
console.log(qfive % qfiveb); // 2


//Mini Project- Personal Introduction Card
let MyfullName = "Khurshida Akter";
let Myage = 22;
let mycountry = "Bangladesh";
let myfavoritelanguage = "JavaScript";
let mydreamjob = "Full-Stack Web Developer";
let myyearstogoal = 1;
let islearningJS = true;

console.log("================================");
console.log("          MY PROFILE      ");
console.log("================================");
console.log("");
console.log("Name: " + MyfullName);
console.log("Age: " + Myage);
console.log("Country: " + mycountry);
console.log("Favorite Programming Language: " + myfavoritelanguage);
console.log("Dream Job: " + mydreamjob);
console.log("Years to Achieve Goal: " + myyearstogoal);
console.log("Currently Learning JavaScript: " + islearningJS);
console.log("");
console.log("================================");