///***PHASE-1: */

//1. Create an array with 3 items of your choice. Log it.
//Expected: array with your 3 items printed


// const myArray = ["Apple", "Banana", "Cherry"];
// console.log(myArray);

// const myHobbies = [];
// myHobbies.push("Overthinking");
// myHobbies.push("Stressing");
// myHobbies.push("Sleeping");

// console.log(myHobbies);


// //2. Log the length of the array from Task 1.
// //Expected: 3
// // console.log(myHobbies.length);

// //3. Log the item at index 0 and index 2 of the array.
// console.log(myHobbies[0]);
// console.log(myHobbies[2]);

// //4. Change the item at index 1 to a new value. Log the array.
// myHobbies[1] = "Coding";
// console.log(myHobbies);

// //5. Add one item to the end of the array. Log the array.
// myHobbies.push("Gaming");
// console.log(myHobbies);

// //6. Remove the last item from the array. Log the array and the removed value.
// myHobbies.pop();
// console.log(myHobbies);

// //7. Add one item to the start of the array(by altering the original array). Log the array.
// myHobbies.unshift("Reading");
// console.log(myHobbies);

// //or you can use concat to add an item to the start of the array(by creating a new array). 

// myHobbies = ["Reading"].concat(myHobbies);
// console.log(myHobbies); 


// //8. Remove the first item from the array. Log the array and the removed value.
// const removedItem = myHobbies.shift(); //by altering the original array
// // const newHobbies = myHobbies.slice(1); //by creating a new array
// // const removedItem = myHobbies[0];

// //const newHobbies = myHobbies.filter((item, index) => index !== 0);  //by creating a new array

// console.log(myHobbies);
// console.log(removedItem);

// // 9. Check whether the array contains a specific value. Log true or false.
// console.log(myHobbies.includes("Coding")); // true
// console.log(myHobbies.includes("Gaming")); // false


// // 10. Find the position of a specific value in the array. Log the number.
// console.log(myHobbies.indexOf("Coding")); // 2
// console.log(myHobbies.indexOf("Gaming")); // -1

// // 11. Loop through the array with a for loop and log each item.
// for (let i = 0; i < myHobbies.length; i++) {
//     console.log(myHobbies[i]);
// }

// // 12. Loop through the array with a while loop and log each item.
// let j = 0;
// while (j < myHobbies.length) {
//     console.log(myHobbies[j]);
//     j++;
// }   


// //EXTRA:

// //js filter() method is used to create a new array with all elements that pass the test implemented by the provided function. It takes a callback function as an argument, which is called for each element in the array. The callback function should return true or false, indicating whether the element should be included in the new array.
// //format:
// const newArray = array.filter((element, index, array) => {
//   // শর্ত দিন যা true অথবা false রিটার্ন করবে
// });

// //ex-1:
// const sports = ["soccer", "basketball", "tennis", "baseball", "swimming"];
// const favSports = sports.filter(sport => sport !== "baseball");
// console.log(favSports); // Output: ["soccer", "basketball", "tennis", "swimming"]

// //ex-2:
// const items = [ {name: 'chocholate', price: 50, quantity: 80}, 
//                 {name: 'ice cream', price: 100, quantity: 95}, 
//                 {name: 'cake', price: 150, quantity: 0}
//             ];
// const availableItems = items.filter(item => item.quantity > 1);
// console.log(availableItems);

// //ex-3: filter out duplicate  values from an arrray
const duplicateNumbers = [1, 2, 2, 3, 2, 4, 4, 5, 1, 3, 4];                                                                                        
 const uniqueNumbers = duplicateNumbers.filter((num, index, arr) => arr.indexOf(num) === index);
//          // indexOf সবসময় প্রথমবার পাওয়া ইন্ডেক্সটি দেয়
// console.log(uniqueNumbers); // আউটপুট: [1, 2, 3, 4, 5]



//extra: 
// const fruits = ['apple', 'banana'];
// const veggies = ['carrot', 'potato'];
// const grains = ['rice', 'wheat'];

// const food = fruits.concat(veggies, grains);   /// food = fruits + (veggies + grains) 
// console.log(food); 




///***PHASE-2: */
// 1. Combine two arrays into one new array. Log the result. USE CANCAT() METHOD.
    const arr1 = ["mur", "khur", "gul", "am", "ab"];
    const arr2 = ["alu", "peyaj", "morich", "begun", "shosha"];
    const finalarray = arr1.concat(arr2);

    //console.log(finalarray);

// 2. Take a portion of an array (not the whole thing) without changing the original. Log the result. USE SLICE() METHOD.
    const arraySlice = arr1.slice(1, 3);
    //console.log(arraySlice);

    
// 3. Turn an array of words into a single sentence string. USE JOIN() METHOD. 
const arr3 = ["i", "love", "pizza"];
let sentence = arr3.join(" ");
//console.log(sentence);   //i love pizza
 
// 4. Check two variables (one array, one not) and log whether each is an array.USE Array.isArray() METHOD.
let phone = 1568604317;
const call = ["moli", "sriti", "lamiya"];
//console.log(Array.isArray(phone));
//console.log(Array.isArray(call));

// 5. Reverse an array of at least 5 items. Log the result.USE REVERSE() METHOD.
const favBrands = ["prada","nike", "panda", "gucchi", "cat"];
let reversedFavBrands = favBrands.reverse();
//console.log(reversedFavBrands);

// 6. Sort an array of names alphabetically. Log the result.USE SORT() METHOD.
const friends = ["amena", "liza", "koholica", "mila"];
let sortedFriends = friends.sort();
//console.log(sortedFriends);

// 7. Sort an array of numbers in ascending order, keeping numeric order correct (not string order).USE SORT() METHOD WITH A COMPARISON FUNCTION.
const favNumbers = ["5", "3", "4", "2"];
let sortedFavNumbers = favNumbers.sort((a, b) => a-b);
//console.log(sortedFavNumbers);

// 8. Given an array of numbers, log only the values greater than 10, using a loop.USE FILTER() METHOD OR A LOOP.
const primeNumbers  = [2, 3, 5, 7, 11, 13, 17];
for(num of primeNumbers){
    if(num>10){
        //console.log(num);
    }
}

// 9. Given an array of numbers, calculate and log the total sum, using a loop.USE REDUCE() METHOD OR A LOOP.
const addPrimeNumbers = primeNumbers.reduce((a, b) => a+b, 0);
console.log(addPrimeNumbers);

//EXTRA:

///***PHASE-3: */
// 1. Given an array of numbers, remove duplicates and log the unique values only.
// 2. Given an array of mixed values (numbers and strings), separate them into two arrays and log both.
// 3. Given an array of numbers, find the largest and smallest value without using Math.max or Math.min directly on the whole array (use a loop).
// 4. Flatten a nested array (array containing arrays) into a single flat array.
// Expected: [1,2,3,4,5,6] from something like [1,[2,3],[4,[5,6]]]
// 5. Rotate an array left by one position (first item moves to the end). Log the result.
// Expected: [2,3,4,5,1] from [1,2,3,4,5]






//notes:

//Array Traversal with for Loop:
const fruits = ["Mango", "Banana", "Apple", "Orange"];

for (let i = 0; i < fruits.length; i++) {
    //console.log(`Index ${i}: ${fruits[i]}`);
}

//Array Traversal with while Loop:
let i = 0; 

while (i < fruits.length) {
    //console.log(`Index ${i}: ${fruits[i]}`);
    i++; 
}
//Array Traversal with for..of loop
for (const fruit of fruits) {
    //console.log(`Index ${fruits.indexOf(fruit)}: ` + fruit);
}
//Array traversal with forEach():
//Basic Syntax: array.forEach(function(currentValue, index, arr))
fruits.forEach((fruit, index) => {
     //console.log(`index ${index}: ${fruit}`);
     });

fruits.forEach((fruit) => { 
    //console.log(fruit); 
});

//Array reverse with array.reverse():
const reversed = fruits.reverse();
//console.log(reversed);
//Array reverse without array.reverse():



//sort an array:
fruits.sort();

//**The default sort()puts uppercase letters before lowercase letters ( "Z"comes before "a").
//**To sort strings alphabetically regardless of case, use localeCompare()
fruits.sort((a, b) => a.localeCompare(b));

//Sorting Objects by a Property:
const richest = [
  { name: "Moli", netWorth: 100000 },
  { name: "Sriti", netWorth: 2100000 },
  { name: "Lamiya", netWorth: 50000 }
];

richest.sort((a, b) => a.netWorth - b.netWorth); //Ascending order
richest.sort((a, b) => b.netWorth - a.netWorth); //Descending order



//array.reduce((accumulator, currentValue, currentIndex, array) => { logic here }, initialValue);
