// Problem 1 — Student Introduction Generator
//  Function Name Must be: studentIntroduction
// একটি Online Learning Platform নতুন Student Registration-এর পরে একটি Introduction Message তৈরি করতে চায়।
// Input
// Function একটি Object গ্রহণ করবে।
// Example:
// {name: "Rafi",age: 18,course: "JavaScript"}
// Output
// Template Literal ব্যবহার করে Return করবে—

// Example:
// My name is Rafi. I am 18 years old. I am learning JavaScript.

// Challenge
// Return "Invalid"
// যদি Input Object না হয়
// অথবা name, age অথবা course property না থাকে


function studentIntroduction(student) {
  if (
    student === null ||
    typeof student !== "object" ||
    Array.isArray(student)
  ) {
    return "Invalid";
  }
  else if (!("name" in student) || !("age" in student) || !("course" in student)) {
    return "Invalid";
  }
  
  else {
    return `My name is ${student.name}. I am ${student.age} years old. I am learning ${student.course}.`;
  }
}




let student1 = { name: "poltu", age: 38, course: "nothing" };
let student2 = { name: "Mim", age: 0, course: "Python" };
let student3 ={ name: "Karim", age: 22, course: "" };
let student4 = [{ name: "Poltu", age: 38, course: "nothing" }];
let student5 = { name: "Sakib", age: 25 };
let student6 = "student";

console.log(studentIntroduction(student1));
console.log(studentIntroduction(student2));
console.log(studentIntroduction(student3));
console.log(studentIntroduction(student4));
console.log(studentIntroduction(student5));
console.log(studentIntroduction(student6));
console.log(studentIntroduction(null)); 
console.log(studentIntroduction()); 
