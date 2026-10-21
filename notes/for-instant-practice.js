function add(a, b){
let sum = a+b;

return sum
}
//console.log(sum); //ReferenceError: sum is not defined
console.log(add(10, 15)); //25

function add(a, b){
var sum = a+b;

return sum
}
console.log(sum); //ReferenceError: sum is not defined
console.log(add(10, 15)); //25



// let users = {
//     name: "Khurshida",
//     age: 22,
//     address: {
//         city: {
//             city1: "Rajbari",
//             city2: "Faridpur",
//         },
//         area: "Beradanga 2",
//         Zipcode: 7700,

//     },

// };
// let entry = Object.entries(users);
// console.table(entry);

//console.log(entry); //(3) [Array(2), Array(2), Array(2)]
//console.log(JSON.stringify(entry, null, 2));  
//[["name","Khurshida"],["age",22],["address",{"city": {"city1": "Rajbari","city2": "Faridpur"},"area": "Beradanga 2","Zipcode": 7700}]]
 
