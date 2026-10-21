// Problem 2 — Active User Filter
//  Function Name Must be: filterActiveUsers
// একটি Social Media Platform-এ User-দের Status Check করতে হবে।
// User List একটি Array of Object আকারে দেওয়া আছে।
// Function শুধুমাত্র isActive: true হওয়া User-দের Array Return করবে।

// Input:
// একটি array of object যেখানে name এবং isActive property থাকবে।
// যেমনঃ
// [
//  {name:"A", isActive:true},
//  {name:"B", isActive:false}
// ]
// Output:
// শুধুমাত্র isActive: true হওয়া User-দের Array Return করবে।
// যেমনঃ
// [{name:"A", isActive:true}]

// Challenge:
// Return "Invalid"-->
// 1.Input Array না হলে
// 2.Empty Array হলে
// 3.Object-এ isActive property না থাকলে

// টিপস: filter() ব্যবহার করার চেষ্টা করো।


function filterActiveUsers(users) {
  if (!Array.isArray(users) || users.length === 0) {
    return "Invalid";
  }
  let checkIsActive = false;
  users.forEach((user) => {
    if (user === null || typeof user !== "object" || !("isActive" in user)) {
      checkIsActive = true;
    }
  });

  if (checkIsActive) {
    return "Invalid";
  } else {
    return users.filter((user) => user.isActive === true);
  }
}



let user = [
  { name: "A", isActive: true },
  { name: "B", isActive: false },
];
let user2 = [{ name: "A", isActive: true }, { name: "B" }];
let user3 = [];
let user4 = { name: "A", isActive: true };
let user5 = null;
let user6 = [{ name: "A", isActive: true }, null, 123];
let user7 = [
  { name: "A", isActive: 1 },
  { name: "B", isActive: "true" },
];
let user8 = [
  { name: "A", isActive: false },
  { name: "B", isActive: false },
];

console.log(filterActiveUsers(user));
console.log(filterActiveUsers(user2));
console.log(filterActiveUsers(user3));
console.log(filterActiveUsers(user4));
console.log(filterActiveUsers(user5));
console.log(filterActiveUsers(user6));
console.log(filterActiveUsers(user7));
console.log(filterActiveUsers(user8));
