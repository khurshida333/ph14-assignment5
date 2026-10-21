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
const user = new User("Abdul", 22, "abdul@gmail.com");
user.Age = 30;
console.log(user.Age);
//# sourceMappingURL=getter-setter.js.map