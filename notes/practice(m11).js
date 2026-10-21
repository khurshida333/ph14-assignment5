//**Task 1.1 — Spot the Difference
let str = "hello";
let arr = ["h", "e", "l", "l", "o"];
//console.log(str.length);
//console.log(arr.length);

//console.log(str[0]);
//console.log(arr[0]);

//str.push("!");  //error
//arr.push("!");  //['h', 'e', 'l', 'l', 'o', '!']

//**Task 1.2 — Convert Between Them
//Convert the string to an array
//way-1:
const love = "ILoveBaseball";
const l_o_v_e = love.split("");
//console.log(l_o_v_e);

//way-2:
const favWord = "mutual";
const f_a_v_W_o_r_d = [...favWord];
//console.log(f_a_v_W_o_r_d);

//way-3:
const favSlang = "bastard";
const f_a_v_S_l_a_n_g = Array.from(favSlang);
//console.log(f_a_v_S_l_a_n_g);

//Convert an array to a string
const loveAgain = l_o_v_e.join("");
//console.log(loveAgain);

//**Task 2.1 — Case Conversion
let name = "JavaScript";
//console.log(name.toUpperCase()); //JAVASCRIPT
// console.log(name.toLowerCase()); javascript

let spacing = "    hi there     ";
//console.log(spacing.trim()); //hi there

//**Task 3.1 — Slicing Strings
let sentence = "Learning JavaScript is fun!";
let theWord = sentence.split(" ");
let theWord2 = sentence.slice(9, 19);
//console.log(theWord[0]);  //Learning
//console.log(theWord2);  //JavaScript
// 2. Get the last 4 characters using a negative index
let lastPart = sentence.slice(-4); //fun!
//console.log(lastPart); 

//**Task 3.2 — Combine Strings
let greeting1 = "Hello, ";
let greeting2 = "World.";
let finalGreeting1 = greeting1.concat(greeting2);
//console.log(finalGreeting1); //Hello,  World.

let finalGreeting2 = "Hello, "  + "World.";
//console.log(finalGreeting2);  //Hello,  World.

let greeting3 = "World.";
let finalGreeting3 = `Hello, ${greeting3}`;
//console.log(finalGreeting3); //Hello,  World.

//** Task 4.1 — Three Reversal Methods
//way-1:
function reverseWithMethods(str) {
  return str.split("").reverse().join("");
}
//console.log(reverseWithMethods("JavaScript")); //tpircSavaJ

//way-2:
function reverseWithLoop(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
//console.log(reverseWithLoop("JavaScript")); //tpircSavaJ

//way-3:
function reverseWithModernLoop(str) {
  let reversed = "";
  for (let char of str) {
    reversed = char + reversed; //"J" + "" -> "a" + "J" -> "v" + "aJ" -> "a" + "vaJ" -> 
  }
  return reversed;
}
//console.log(reverseWithModernLoop("Java")); //avaJ

//**Task 5.1 — Build a Profile Object
const studentProfile = {name: "kurshida", age: 22, grade: 13, isEnrolled: true};
//console.log(studentProfile);
//console.log(studentProfile.name);

//**Task 5.2 — Watch the Video Concept
/*অবজেক্ট হলো একটি Remote Control এর মতো।
রিমোটের যেমন বিভিন্ন বাটন থাকে (যেমন: power, volume, channel) যেগুলো এর Properties/funtional features,
এবং বাটনগুলো চাপলে টিভি অন হওয়া বা চ্যানেল বদলানোর মতো যে কাজগুলো ঘটে, সেগুলোই হলো অবজেক্টের Methods।
সহজ কথায়, একটি রিমোটের ভেতরে যেমন টিভির সব কন্ট্রোল একসাথে গোছানো থাকে, অবজেক্টও তেমনি একটি বিষয়ের সব ডেটা ও ফাংশন একসাথে ধরে রাখে।*/
//example:
const tvRemote = {
  brand: "Sony",           // Property
  color: "Black",          // Property
  batteryLevel: "80%",     // Property
  
  changeChannel: function(isButton) { // Method (কাজ)
    return "Channel changed to 101";
  }
};
//console.log(tvRemote.changeChannel(true));

//**Task 6.1 — Dot vs Bracket Notation
let car = { brand: "Toyota", model: "Corolla", year: 2022 };

let carBrand = car.brand;
//console.log(carBrand); //Toyota

let carModel = car["model"];
//console.log(carModel); //Corolla

car["color"] = "blue";  //{ brand: 'Toyota', model: 'Corolla', year: 2022, color: 'blue' }

car.year = 2023;   //{ brand: 'Toyota', model: 'Corolla', year: 2023, color: 'blue' }

//console.log(car);


//**Task 7.1 — Keys and Values
let book = { title: "The Hobbit", author: "Tolkien", pages: 310 };
let bookKeys = Object.keys(book); //['title', 'author', 'pages']
let bookValues = Object.values(book); //['The Hobbit', 'Tolkien', 310]
delete book.pages; //{title: 'The Hobbit', author: 'Tolkien'}


//**Task 7.2 — Nested Objects
let user = {
         username: "coder123",
         address: {  city: "Austin", ip: "78701"  }}
//console.log(user.address.city); //Austin
user.address["country"] = "Bangladesh"; //{city: 'Austin', ip: '78701', country: 'Bangladesh'}
delete user.address.zip;  //{city: 'Austin', ip: '78701', country: 'Bangladesh'}

//** Task 8.1 — Loop Through Properties
let scores = { math: 90, science: 85, art: 95 };
for (let subject in scores) {  //subject=key, scores=arr, scores[subject]->arr[key]= value
  //console.log(`${subject}: ${scores[subject]}`); //math: 90  science: 85  art: 95
}
//console.log(scores.math); //90     arr.key=>value
let count = 0;
let sum = 0;
for (let sub in scores){
    sum += scores[sub];
    count++;
}
//console.log(sum/count);



//**Task 9.1 — Contact Book
let contact = {
  name: "Alex Johnson",
  email: "ALEX@EMAIL.COM",
  phone: "555-1234"
};
let lowEmail = (contact.email).toLowerCase();
contact.email= lowEmail;

for (let info in contact) {  
  //console.log(`${info}: ${contact[info]}`);
}
const favoriteWords = [];
favoriteWords.push("allegedely");
favoriteWords.push("fantastic");
favoriteWords.push("glossy");

let reversedName1 = reverseWithMethods(contact.name);
let reversedName2 = reverseWithLoop(contact.name);
let reversedName3 = reverseWithModernLoop(contact.name);

console.log(reversedName1);//3nosnhoJ xelA
console.log(reversedName2);//3nosnhoJ xelA
console.log(reversedName3);//3nosnhoJ xelA


if (contact.email.includes("@email.com")) {
  console.log("Confirmation: The email address contains '@email.com'.");
}