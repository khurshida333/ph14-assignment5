// //**problem-1: Fix the scope Big
// // rewrite using let to fix the output
// //can't use var as it does not respect global scopes

let status = "Order Placed";
for (let i = 1; i <= 3; i++) {
let status = "Processing Item " + i;
//console.log(status);
}
//console.log("Final Status:", status);

// //Problem 2: Receipt Generator (Template Strings)
// // Build a receipt generator using template strings--
// // take item nome, price, qty as input, output formatted 
// // multiline receipt.
// // Example: Input ("Pen", 20, 3) Output "Pen x3 = 60 Taka"

function receiptGenerator(name, price, qty){
    // return name + " x " + qty + " = " + price; //pen x 3 = 20
      return `${name} x ${qty} = ${price*qty}`;  //pen x 3 = 60
}

console.log(receiptGenerator("pen", 20, 3));


// //**Problem-3: Flexible Total Calculator
// // calculateTotal(...prices) using rest params, sums any number of prices,
// // Example: calculateTotal(0, 100, 200, 300) -> 600
// // Example: calculateTotal (10, 100, 200) -> 270 (10 = discount%)
// // Simple rule: discount is ALWAYS the first argument.

function calculateTotal(discount, ...prices){
    if(!discount){ discount = 0; }
    let total = prices.reduce((accumulator, currentValue) => accumulator + currentValue,0,);
    let discountAmount = (total*discount) / 100;
    let totalAfterDiscountApply = total - discountAmount;
    return totalAfterDiscountApply;
}
//console.log(calculateTotal(10, 100, 200, 50, 300)); //585
//console.log(calculateTotal(null, 100, 200, 50, 300)); //650(wihtout discount)


// //**Problem-4: Merge & De-duplicate Arrays
// //Merge two arrays and remove duplicates using spread + Set.
// //Example: [1, 2, 3] + [2, 3, 4] -> [1, 2, 3, 4]

 let arr1 = [10, 20, 30, 40, 50]
 let arr2 = [50, 60, 20, 90]
 //let margedArray = [...new Set([...arr1, ...arr2])];
 let margedArray = Array.from(new Set([...arr1, ...arr2]));
 //console.log(margedArray.length); //7


 //Array.from():
 //Things Array.from() can convert,
 //1.Set → Array
 //2.String -> Array
 //3.NodeList -> Array


// //**Problem-5: Arrow Function with Default Parameters & Logic**
// // Write an arrow function that calculates shipping cost based on order amount. Free shipping if amount >= 1000, 
// // otherwise charge a default fee 60 taka.
// // Example: `calculateShipping(1200) -> "Free Shipping"`
// // Example: `calculateShipping(500) -> "Shipping Fee: 60 Taka"`
// // Example: `calculateShipping(500, 100) -> "Shipping Fee: 100 Taka"`

const calculateShipping = (orderAmount, shippingFee = 60) => {
    return orderAmount >= 1000 ? "Free Shipping" : `Shipping Fee: ${shippingFee} Taka.`
}
console.log(calculateShipping(1200)); //Free Shipping
console.log(calculateShipping(500));   //Shipping Fee: 60 Taka.
console.log(calculateShipping(500, 100));  //Shipping Fee: 100 Taka.


// // **Problem-6: Arrow Function with Multiple Conditions**
// // Write an arrow function that assigns a grade based on marks.
// // 90+ -> "A+", 80-89 -> "A", 60-79 -> "B", below 60 -> "Fail"
// // Example: `getGrade(95) -> "A+"`
// // Example: `getGrade(82) -> "A"`
// // Example: `getGrade(45) -> "Fail"`

const getGrade = (mark) => {
    return typeof mark != "number" ? "Invalid" : mark >= 90 ? "A+" : mark >= 60 ? "B+" : "Fail"
};
console.log(getGrade(95)); //A+
console.log(getGrade(82));  //B+
console.log(getGrade(45));   //Fail
console.log(getGrade("Utsho")); //Invalid
console.log(getGrade([])); //Invalid


// // **Problem-7: Nested Response Extractor**
// // Extract specific fields from a nested API-like response object using destructuring, with renaming + default value.
// // Example: `{ user: { name: "Rafi", age: 22 } } -> extract name as userName, default age = 18 if missing`

const responseExtractor = (obj) => {
  const {user: { name: userName, age = 18 }} = obj;
  return {userName,age};
};

console.log(responseExtractor({ user: { name: "Rafi", age: 22 } })); ///{ userName: 'Rafi', age: 22 }
console.log(responseExtractor({ user: { name: "Rafi", age: 25 } }));  //{ userName: 'Rafi', age: 25 }
console.log(responseExtractor({ user: { name: "Nishat" } }));   //{ userName: 'Nishat', age: 18 }


// //**Problem-8: Swap & Rest Extractor
// // Swap two variables and extract first/rest elements from an array using destructuring, no temp variable.
// // Example:[a, b] = [b, a]
// // Example:[first, ...rest] = [10, 20, 30, 40] -> first=10, rest=[20, 30, 40]

let a = 5;
let b = 10;

[a, b] = [b, a];

console.log(a); // 10
console.log(b); // 5

const numbers = [10, 20, 30, 40];
const [first, second, ...rest] = numbers;

console.log(first); // 10
console.log(second); //20
console.log(rest);  //[30, 40]


// **Problem-9: Most Expensive Product
// Given an object of product prices, use Object.keys()or Object.entries()+ loop to find the most expensive product.
// Example:{ pen: 20, book: 150, bag: 500 } -> "bag"

function mostExpensiveProduct(obj) {
    const products = obj.products; 
    let expensiveProduct = "";
    let maxPrice = 0;
    for (const [product, price] of Object.entries(products)) {
        if (price > maxPrice) {
            maxPrice = price;
            expensiveProduct = product;
        }
    }
    return expensiveProduct; 
}
console.log(mostExpensiveProduct({ products : { pen: 20, book: 150, bag: 500 } })); 


// Problem-10: Safe Nested Access
// Safely access deeply nested optional data using ?.and ??without throwing errors.
// Example: user?.address?.city ?? "City not found"when address is undefined

const getCity=(user)=> {
    return user?.address?.city
};
let user1 = {
    name: "khushi",
    address: { city: "cumilla",},
};
let user2 = {
    name: "mushi",
    address: null,
};
console.log(getCity(user1))
console.log(getCity(user2))


//Problem-11: Add Grade to Each Student (Without Changing Original)
// You have an array of student objects, each with name and marks. Create a NEW array where every student also has a "grade" field,
// based on their marks. The ORIGINAL array must stay exactly the same.
// Grading rules:
// marks >= 90->"A+"
// marks >= 80->"A"
// marks >= 60->"B"
// below 60->"Fail"
// Input: [{ name: "Rafi", marks: 85 },{ name: "Karim", marks: 45 }]
// Output (new array): [{ name: "Rafi", marks: 85, grade: "A" },{ name: "Karim", marks: 45, grade: "Fail" }]
// Original array must remain untouched (no "grade" field added to it).


function findGradeByMark(mark){
   return typeof mark != "number" ? "Invalid" : mark >= 90 ? "A+" : mark >= 80 ? "A" : mark >= 60 ? "B" : "Fail"
};
function addGradeFieldToStudentArr(studentArray){
    const gradeAddedStudentArray = studentArray.map(student=>{
        return { name: student.name, marks: student.marks, grade: findGradeByMark(student.marks) }
    })
    return gradeAddedStudentArray;
};
let students = [ { name: "Rafi", marks: 85 },{ name: "Karim", marks: 45 } ]
console.log(addGradeFieldToStudentArr(students));



// Problem-12: Cart Total Calculator
// You have an array of cart items, each with a name, price, and qty (quantity). Calculate:
// Total number of items in the cart (sum of all qty)
// Total cost (sum of price x qty for each item)
// Then print one final message using a template string:
// "Total: X items, Y Taka"
// Input:[{ name: "Pen", price: 100, qty: 1 },{ name: "Notebook", price: 100, qty: 2 }]
// Output:"Total: 3 items, 300 Taka"
// Bonus: if the cart is missing (null/undefined), don't crash – print "Total: 0 items, 0 Taka" instead.


function whatToPay(items){
    let allPrices=0;
    let allQty=0;
      for(const item of items){
        allPrices += item.price* item.qty;
        allQty += item.qty;
      }
      return `Total: ${allQty} items, ${allPrices} Taka`;
}
console.log(whatToPay([{ name: "Pen", price: 100, qty: 1 },{ name: "Notebook", price: 100, qty: 2 }]));