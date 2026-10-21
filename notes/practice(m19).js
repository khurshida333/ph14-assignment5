// Problem-1: Bulk Discount Applier
// applyDiscount(prices, rate)– apply a discount % to every price in the array and return a NEW array. The ORIGINAL
// prices array must stay exactly the same.

// Input:
// prices = [500, 1000, 250]
// rate   = 10   (10% discount)

// Output:[450, 900, 225]
// Original prices array must remain [500, 1000, 250] afterwards.



// function applyDiscount(prices, rate){
//     return prices.map((amounts)=>amounts-(amounts*rate)/100);
// }
// console.log(applyDiscount([500, 1000, 250], 10))




// Problem-2: Passing Students Filter
// getPassingStudents(students, threshold)- return only the students whose marks are greater than or equal to the
// given threshold.

// Input:
// students = [{ name: "Rafi", marks: 75 },{ name: "Karim", marks: 40 },{ name: "Utsho", marks: 60 },{ name: "Akash", marks: 59 }]
// threshold = 60
// Output:[{ name: "Rafi", marks: 75 },{ name: "Utsho", marks: 60 }]

// let students =[{ name: "Rafi", marks: 75 },{ name: "Karim", marks: 40 },{ name: "Utsho", marks: 60 },{ name: "Akash", marks: 59 }]

// function getPassingStudents(students, threshold){
//     const newStudents = students.filter(stdn=>stdn.marks >= threshold);
//     return newStudents;
// }
// console.log(getPassingStudents(students, 60));




// Problem-3: User Lookup by ID
// findUserById(users, id)– find and return the single user object whose id matches. If no user matches, returns "User not found".

// Input:
// users = [
//   { id: 1, name: "Rafi" },
//   { id: 2, name: "Karim" }
// ]
// id = 2
// Output:
// { id: 2, name: "Karim" }


// function findUserById(users, id){
//    const thatUser=users.find(userId=>userId.id===id)
//     return thatUser;
// }
// let users = [ { id: 1, name: "Rafi" }, { id: 2, name: "Karim" }];
// console.log(findUserById(users, 2));



// Problem-4: Shopping Cart Total (reduce)
// getCartTotal(cart)– sum price * qty across every item in the cart reduce()using
// Input: cart = [{ name: "Pen", price: 20, qty: 3 },{ name: "Notebook", price: 50, qty: 2 }]
// Output: 160  (20*3 + 50*2)

// function getCartTotal(cart){
//     return cart.reduce((total, item)=>{return (item.price*item.qty)+total},0);
// }
// let cart = [{ name: "Pen", price: 20, qty: 3 },{ name: "Notebook", price: 50, qty: 2 }];
// console.log(getCartTotal(cart));


// Problem-5: Filtered Cart Total (Chaining filter -> map -> reduce)
// getExpensiveItemsTotal(cart, minPrice)– from the cart, keep only items priced at or above minPrice, then calculate
// the total cost ( price * qty) of just those items – all in ONE chained expression.

// Input:  cart = [
//   { name: "Pen", price: 20, qty: 3 },
//   { name: "Headphone", price: 800, qty: 1 },
//   { name: "Notebook", price: 50, qty: 2 },
//   { name: "Watch", price: 1500, qty: 1 }
// ]
// minPrice = 500

// Output:2300  (800*1 + 1500*1)
// Steps to build:
// 1.filteralone -> just the expensive items
// 2.filter+ map-> price*qtyfor each expensive item
// 3.filter+ map+ reduce-> single total number

// function getExpensiveItemsTotal(cart, minPrice){
//    const ExpensiveProducts = cart.filter(item => item.price >= minPrice);
//    return ExpensiveProducts.reduce((total, item)=>{return (item.price*item.qty)+total},0);
// }

// let cart = [
//   { name: "Pen", price: 20, qty: 3 },
//   { name: "Headphone", price: 800, qty: 1 },
//   { name: "Notebook", price: 50, qty: 2 },
//   { name: "Watch", price: 1500, qty: 1 }
// ]
//  console.log(getExpensiveItemsTotal(cart, 500));


// Problem-6: Assignment Life (Closures)
// Real-life scenario: On Programming Hero, every student gets 3 LIVES. Each time you submit an assignment LATE for 60 marks, you lose 1 life.
// When lives hit 0, you can't submit late assignment for 60 marks. You want ONE function that can create a fresh, independent life-counter.
// createLifeCounter()– returns a function. Every time you call that returned function (on a late submission), it decreases a PRIVATE lives count
// by 1 and returns the remaining lives. There is NO global variable storing lives – it lives only inside the closure.

// Input:
// const rahimLives = createLifeCounter();
// rahimLives(); // late submission
// rahimLives(); // late submission
// Output:
// 2
// 1


// function createLifeCounter(){
//     let initialLives =3;
//     return function(){
//         initialLives --;
//         return initialLives;
//     }
// }
// const rahimLives = createLifeCounter();
// const shohiniLives = createLifeCounter();

// console.log(rahimLives()); //2
// console.log(rahimLives()); //1
// console.log(rahimLives()); //0
// console.log(shohiniLives()); //2

// Problem-7: Custom Sort – Descending Numbers
// sortDescending(nums)– sort an array of numbers from largest to smallest, using a comparator callback passed 
// to .sort(). Return a NEW array – don't mutate the original numsarray.
// Input:
// [1, 10, 2, 25, 3]
// Output:
// [25, 10, 3, 2, 1]

// const sortDescending = (nums) => {
//   return [...nums].sort((a, b) => b - a);
// };
// const originalNums = [1, 10, 2, 25, 3];
// const sortedNums = sortDescending(originalNums);

// console.log("Sorted Array:", sortedNums);   // Output: [25, 10, 3, 2, 1]
// console.log("Original Array:", sortedNums); // Output: [1, 10, 2, 25, 3] (Untouched)




// Problem-8: Fix the Mutation Bug – Discount Preview
// previewDiscount(cart)– should return a NEW array showing what each cart item's price WOULD be after a 10% discount, 
// WITHOUT changing the original cart. The buggy version accidentally mutates the original objects because objects/arrays
// are passed by REFERENCE – writing to item.priceinside map()edits the very same object the original cart array points to.

// Input: cart = [{ name: "Pen", price: 100 },{ name: "Bag", price: 500 }]
// Output (new array; original cart price fields unchanged):
// [
//   { name: "Pen", price: 90 },
//   { name: "Bag", price: 450 }
// ]


// function previewDiscount(cart, discount = 10){
//     return cart.map((item)=> {return{...item, price: item.price-(item.price*discount)/100 }} ); 
// }
// const cart = [{ name: "Pen", price: 100 },{ name: "Bag", price: 500 }];
// console.log(previewDiscount(cart));
// console.log(cart);


