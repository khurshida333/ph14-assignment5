"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    _name;
    constructor(name) {
        this._name = name;
    }
    makeSound() {
        console.log("Animal can make sound!");
    }
}
class Cat extends Animal {
    makeSound() {
        console.log("Meowwwwwwwwwww!");
    }
}
const cat = new Cat("Billu");
console.log(cat); //Cat { _name: 'Billu' }
cat.makeSound(); //Animal can make sound!  -->before adding makeSound() to the cat class
cat.makeSound(); //Meowwwwwwwwwww!   
class Shape {
}
class Circle extends Shape {
    radius;
    constructor(radius) {
        super();
        this.radius = radius;
    }
    area() {
        return 3.1416 * this.radius * this.radius;
    }
}
class Rectangle extends Shape {
    height;
    width;
    constructor(height, width) {
        super();
        this.height = height;
        this.width = width;
    }
    area() {
        return this.height * this.width;
    }
}
const circle = new Circle(5);
const rectangle = new Rectangle(3, 4);
console.log(circle.area()); //78.54
console.log(rectangle.area()); //12
//node .\dist\type\polymorphism.js  
//# sourceMappingURL=polymorphism.js.map