// function calculateBmi(weight, height) {
//     const bmi = weight / (height * height);
//     return bmi;
// }

// let w=50; //kg
// let h=1.55 //m

// // if(calculateBmi(w, h) <= 18.5){
// //     console.log("Underweight"); 
// // }
// // else if(calculateBmi(w, h) >= 18.5 && calculateBmi(w, h) <= 24.9){
// //     console.log("Healthy Weight"); 
// // }
// // else if(calculateBmi(w, h) >= 25 && calculateBmi(w, h) <= 29.9){
// //     console.log("Overweight"); 
// // }
// // else{
// //     console.log("Obesity");
// // }


// //more effecient

// let bmi= calculateBmi(w, h);

// if(bmi < 18.5){
//     console.log("Underweight"); 
// }
// else if(bmi >= 18.5 && bmi <= 24.9){
//     console.log("Healthy Weight"); 
// }
// else if(bmi >= 25 && ImageBitmap <= 29.9){
//     console.log("Overweight"); 
// }
// else{
//     console.log("Obesity");
// }


const numbers1 = [1, 5, 8];
const sum = numbers1.reduce((total, num) => total+num, 0);  //array.reduce((accumulator, currentValue) => { লজিক }, initialValue);
//console.log(sum);


let total = 0;
const numbers2 = [1, 5, 8];
for(let i=0; i<numbers2.length; i++){
    total+= numbers2[i];
}
//console.log(total);

let users = {
    name: "Khurshida",
    age: 22,
    address: {
        city: "Rajbari",
        area: "Beradanga 2",
        Zipcode: 7700,

    },
    
};

//console.log(users["address"]); //{city: 'Rajbari', area: 'Beradanga 2', Zipcode: 7700}
//console.log(users.address);    //{city: 'Rajbari', area: 'Beradanga 2', Zipcode: 7700}
//console.log(users.address.city);  //Rajbari
//console.log(users["address"]["city"]);  //Rajbari

let entrys = Object.entries(users);  
console.log(JSON.stringify(entrys, null, 2));  
//[["name","Khurshida"],["age",22],["address",{"city": "Rajbari","area": "Beradanga 2","Zipcode": 7700} ]]
console.log(entrys);  // (3) [Array(2), Array(2), Array(2)]
console.table(entrys); //(3) [Array(2), Array(2), Array(2)]
/*┌─────────┬───────────┬─────────────┐
  │ (index) │ 0         │ 1           │
  ├─────────┼───────────┼─────────────┤
  │ 0       │ 'name'    │ 'Khurshida' │
  │ 1       │ 'age'     │ 22          │
  │ 2       │ 'address' │ [Object]    │
  └─────────┴───────────┴─────────────┘*/

console.log(entrys[0][0]);  //name
console.log(entrys[0][1]);  //Khurshida 
console.log(entrys[1][0]);  //age
console.log(entrys[1][1]);  //22


// **Basic Array Methods
// array.length,
// array.length=2    **sets the array's length to 2
// array.at(2);  **access the 3rd element of the array
// array.join(" * ");   ** simply introduces " * " a kind of seperator between each array element.
// array.toString()      ** Convert (to string)
// array.pop("lastElement")    **Deletes the last element of the array .
// array.push("newElement")    **Adds a new element to the very end of the array .
// array.shift("firstElement")   **Deletes the very beginning element of the array .
// array.unshift("newElement")   **Adds a new element to the very beginning of the array .
// array.isArray()
// array.delete[2]  **removes the value at index 2, leaving an empty/ undefinedhole without changing the array's length.
// array.concat(array2, array3, array4)  **Creates a new array by concatenating two or more arrays together .
// array.copyWithin(target, start, end)  **copies array elements to another position in an array.
// array.flat(2)   **Create a new array with 2 sub-array element combined into one
// array.slice()    **Cuts a specific part of an array and creates a new array.
// array.splice()  **array.splice(start, deleteCount, item1, item2, /* ... */)
    //array.splice(2, 1)  **Removes 1 element at index 2.
    //array.splice(2, 0, 'new')   **Inserts 'new'at index 2 without deleting.
    //array.splice(2, 1, 'new')   **Deletes 1 element at index 2 and puts 'new'in its place.
// array.toSpliced(start, deleteCount, item1, item2)    **same as splice, but it modifies the original array.

//array.sort()    **sorts an array alphabetically; chances the original array
//array.toSorted()   **sort an array nut not the original one
//array.sort() + array.reverse()   **sort an array in descending order

//array.reverse() **reverse an array
//array.toReversed()   **reverse an array but not the original one
//array.reduce((accumulator, currentValue, currentIndex, array) => { logic here }, initialValue);
//array.map()   **array.map(currentValue => logic here);
//string.includes(the_short_string_need_to_be_searched_in_the_main_string, the_index_it_will_start_searcging_from)         ** 
//Use JSON.parse()to turn Text → Object 
//Use JSON.stringify()to turn Object → Text .
//Object.entries(obj)     **returns an array of the key/value pairs of an object .
//.charAt(0)   **Get the first character in a string
//.charAt(text.length-1)   **Get the last character in a string
// .charAt(0).toUpperCase() + text.slice(1)   **Capitalize the first letter of a string
//Math.max(...arr);     **Get the maximum number from an array