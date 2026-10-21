class Animal {
    private _name;

    constructor(name:string){
        this._name = name
    }
    makeSound():void {
        console.log("Animal can make sound!")
    }
}
class Cat extends Animal {


    makeSound(): void {
        console.log("Meowwwwwwwwwww!")
    }
}
const cat = new Cat("Billu")
console.log(cat) //Cat { _name: 'Billu' }
cat.makeSound()  //Animal can make sound!  -->before adding makeSound() to the cat class
cat.makeSound()  //Meowwwwwwwwwww!   
    


abstract class Shape{
    abstract area():number
}
class Circle extends Shape {
    radius:number


    constructor(radius:number){
        super()
        this.radius = radius
    }
    area(): number {
        return 3.1416*this.radius*this.radius
    }
}
class Rectangle extends Shape {
    height:number
    width:number

    constructor(height:number, width:number){
        super()
        this.height = height
        this.width = width
    }
    area(): number {
        return this.height* this.width
    }
}
const circle = new Circle(5)
const rectangle = new Rectangle(3, 4)

console.log(circle.area())   //78.54
console.log(rectangle.area())   //12
 

//node .\dist\type\polymorphism.js  