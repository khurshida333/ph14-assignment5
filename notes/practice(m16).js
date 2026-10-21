//"this" refers to the object currently executing the code based on how a function is called,
//except in arrow functions, which inherit thisfrom their surrounding scope. */

//example:
Array.prototype.last = function() {
    if(this.length === 0){
        return -1;
    }
    return this[this.length-1];
};

//destructuring an array:
//remember: sequence matters in arrays
const arr = [1, 2, 3, 4, 5];
//const [first, second, ...rest] = arr; 
const [first, second, , fourth, ,] = arr; ///skipping the third element and the fifth element in the array
console.log(first); // 1
console.log(second); // 2
//console.log(rest); // [3, 4, 5]
console.log(fourth); // 4

//destructuring an object:
const obj = { 
    name: "Alice", 
    age: 30, 
    city: "New York", 
    pastJobs: {
        job1: "Engineer(1y)",
        job2: "Manager(2y)"
    }
};

const { age, name, city: hometown, pastJobs: { job1, job2 } } = obj;



console.log(name); // "Alice"
//console.log(age); // 30
//console.log(obj.city); // "New York" (not destructured, but still accessible)
console.log(age, hometown); // 30 "New York" (renamed variable)
console.log(job1, job2); // "Engineer(1y)" "Manager(2y)" (destructuring nested object)


//Object.keys(): Returns an array of all property names (keys).
const user1 = {name: "Alice", age: 21, city: "Dhaka"};
console.log(Object.keys(user1)); // ["name", "age", "city"]


//Object.values(): Returns an array of all property values.
const user2 = { name: "moli",age: 20,city: "rajshahi" };
console.log(Object.values(user2)); // ["moli", 20, "rajshahi"]


//Object.entries(): Returns an array of key-value pairs as arrays.
const user3 = { name: "sriti",age: 19,city: "rajbari" };
console.log(Object.entries(user3)); // [["name", "sriti"], ["age", 19], ["city", "rajbari"]]

//*Object.entries(): Useful for looping:
for (const [key, value] of Object.entries(user3)) {console.log(key, value);} //name sriti  age 19   city rajbari


//delete: Removes a property from an object.(changes the original object)
const user4 = {name: "mushi",age: 25};
delete user4.age;
console.log(user4);  //{ name: 'mushi' }


//Object.seal(): Prevents adding or removing properties from an object, but allows modifying existing properties.
const user5 = {name: "koli",age: 28};
Object.seal(user5);

user5.age = 22;        // ✅ Allowed
user5.city = "Dhaka";  // ❌ Not allowed
delete user5.age;      // ❌ Not allowed

console.log(user5); //{ name: 'koli', age: 22 }

//Object.freeze(): Prevents adding, removing, or modifying properties of an object.Makes the object completely read-only.
const user6 = {name: "Alice",age: 21};
Object.freeze(user6);

user6.age = 22;        // ❌
user6.city = "Dhaka";  // ❌
delete user6.age;      // ❌

console.log(user6);  //{ name: 'Alice', age: 21 } (unchanged)



//Primitive Data Types:
//