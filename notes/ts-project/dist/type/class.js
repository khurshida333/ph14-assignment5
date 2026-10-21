"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    name;
    email;
    age;
    marks;
    constructor(name, email, age, marks) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.marks = marks;
    }
}
const rafi = new Student("Rafi", "rafi@gmail.com", 16, 200);
const sadiya = new Student("Sadiya", "sadiya@gmail.com", 19, 150);
console.log(rafi);
console.log(sadiya);
//# sourceMappingURL=class.js.map