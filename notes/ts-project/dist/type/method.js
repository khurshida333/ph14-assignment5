"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ChaShop {
    title;
    soldItems = [];
    constructor(title) {
        this.title = title;
    }
    buy(name, price) {
        this.soldItems.push({ name, price });
    }
    totalSold() {
        const Total = this.soldItems.reduce((acc, item) => acc + item.price, 0);
        return Total;
    }
}
const shop1 = new ChaShop("Tea Shop");
shop1.buy("Tea", 10);
shop1.buy("Biscuit", 5);
console.log(shop1.totalSold());
// class Student {
//     name:string
//     email:string
//     age:number
//     marks:number
//     constructor(name:string, email:string, age: number, marks:number){
//         this.name = name
//         this.email = email
//         this.age = age
//         this.marks = marks
//     }
//     getInfo(): string {
//         const info = `Nmae: ${this.name}\nEmail: ${this.email}`
//         return info
//     }
// }
// const rafi = new Student("Rafi", "rafi@gmail.com", 16, 200)
// const sadiya = new Student("Sadiya", "sadiya@gmail.com", 19, 150)
// console.log(rafi.getInfo())
// console.log(sadiya.getInfo())
//# sourceMappingURL=method.js.map