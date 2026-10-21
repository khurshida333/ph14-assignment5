"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    _name;
    _age;
    _email;
    constructor(name, age, email) {
        this._name = name;
        this._age = age;
        this._email = email;
    }
    get Age() {
        return this._age;
    }
    set Age(value) {
        if (value < 0 || value > 100) {
            throw new Error("Age is not valid!!");
        }
        this._age = value;
    }
}
class Student extends User {
    _fee;
    constructor(name, age, email, fee) {
        super(name, age, email);
        this._fee = fee;
    }
}
const student = new Student("Rafi", 16, "rafi@gmail.com", 300);
console.log(student); //Student { _name: 'Rafi', _age: 16, _email: 'rafi@gmail.com', _fee: 300}
const user = new User("Abdul", 22, "abdul@gmail.com");
console.log(user); //User { _name: 'Abdul', _age: 22, _email: 'abdul@gmail.com' }
//# sourceMappingURL=inheritence.js.map