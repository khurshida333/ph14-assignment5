//"closure:Closure is when a function is able to remember and access its lexical scope even when that function
//is executing outside its Lexical scope"
function cashRegister() {
    let amount = 0;

    return function(payableAmount){
        amount += payableAmount;
        return amount;
        }
}
let coffeeShopCashCounter = cashRegister();
let restaurantCashCounter = cashRegister();

//console.log(coffeeShopCashCounter(200)); //0+200=200
//console.log(coffeeShopCashCounter(200));  //200+200 = 400
//console.log(coffeeShopCashCounter(100));  //400+100 = 500

//console.log(restaurantCashCounter(50)); ///0+50 = 50;
//console.log(restaurantCashCounter(100)); ///50+100 = 150;

//callback Function-01:
function calculator (a, b, cb) {
let sum = a + b;
cb(sum)
}
function displayResult(result) {
//console.log(result);
}
calculator (5, 5, displayResult) //10
calculator (50, 10, displayResult)  //60

//callback Function-02:
function registerStudent(cb){
    console.log("User is registering. Need more data.");
    return cb()
}

function userBasicInfo(){
    let student = { name: "khushi", age:22, roll: 12 }
    return student
}
function pastAcademicInfo(){
    let academicInfo = { ssc : "4.44", hsc: "4.00" }
    return academicInfo
}

//console.log(registerStudent(userBasicInfo));   //User is registering. Need more data.
                                               //{ name: 'khushi', age: 22, roll: 12 }
//console.log(registerStudent(pastAcademicInfo));  //User is registering. Need more data.
                                                 //{ name: 'khushi', age: 22, roll: 12 }
                                                 //User is registering. Need more data.
                                                 //{ ssc: '4.44', hsc: '4.00' }

//forEach():
//**Use it when you want to perform an action for every element. 
//**does not create a new array.
let names = ["Asha", "Rafi", "Mina"];
    names.forEach(name => { 
        //console.log("Hello " + name); 
    });  //Hello Asha  Hello Rafi  Hello Mina

//map():
//**Use this function, when you want to change every element and get a new array.
let numbers = [1, 2, 3, 4];
let doubled = numbers.map(number => { return number * 2; });
//console.log(doubled); //[ 2, 4, 6, 8 ]

//filter():
//**Use this when you want to select multiple elements based on a condition.
let nums = [10, 15, 20, 25, 30];
let bigNums = nums.filter(number => number >= 20);
//console.log(bigNums); //[ 20, 25, 30 ]

//find():
//**Use this when you want one item, specifically the first item that satisfies the condition.
let allNums = [5, 12, 18, 25, 30];
let result = allNums.find(number => number > 15);
//console.log(result); //18


//slice():
//**slice(start, end) copies elements from start up to, but not including, end.
//**does not change the original array. 
let fruits = ["apple", "banana", "mango", "orange", "grape"];
let croppedFruits = fruits.slice(1, 4);
let firstThree = fruits.slice(0, 3);
let fromIndex2ToTheEnd = fruits.slice(2);
let last2Elements = fruits.slice(-2);

//console.log(croppedFruits);  //[ 'banana', 'mango', 'orange' ]
//console.log(fruits);  //[ 'apple', 'banana', 'mango', 'orange', 'grape' ]

//reduce():
//**it processes the array and accumulates the result into a single value.
//**used for counting frequency also
let arr = [10, 20, 30, 40];

let total = arr.reduce((sum, number) => {
    return sum + number;
}, 0);

//console.log(total);

//Primitive Data Types(Immutable): Memory->Stack
//numeric type: Number,  BigInt
//Non-Numeric type: String, Boolean,  Undefined,  Null, Symbol  

//Non-Primitive Data Types(mutable): Memory->Heap
// Objects: Object, Array, Function, Date, RegExp, Map, Set, WeakMap, WeakSet


// Undefined ==> A variable with no assigned value.
// Null ==> A value representing object absence
// symbol ==> A unique primitive identifier


//falsy values: false, 0, null, undefined, NaN
//truthy values: {}--> empty object, []-> empty array, "0", " ", "false"


// == --> convert type before comparing(it can even become true for only similar values without considering types)
//=== --> compare type and value both(without converting type) and it's predictable and bug free

//JavaScript variables have 3 types of scope:
// *Global scope
let name = "Utsho"
if(true) {
//console.log(name);
}
for(let i = 0; i<5;i++){
//console.log(name);
}

// *Function scope
//var maintain function scope only
//var and let maintains block scope
function add(a, b){
let sum = a+b;
//console.log(sum); //25
return sum
}
//console.log(add(10, 15)); //25

function add(a, b){
let sum = a+b;

return sum
}
//console.log(sum); //ReferenceError: sum is not defined
//console.log(add(10, 15)); //25

function add(a, b){
var sum = a+b;

return sum
}
//console.log(sum); //ReferenceError: sum is not defined
//console.log(add(10, 15)); //25



// *Block scope
//var and let maintains block scope
{
let address = "Badda, Dhaka"
//console.log(address); //Badda, Dhaka
}
//console.log(address); //ReferenceError: address is not defined.

{
var address = "Badda, Dhaka"
//console.log(address); //Badda, Dhaka
}
//console.log(address); //Badda, Dhaka


