class Student {
    name:string
    email:string
    age:number
    marks:number

    constructor(name:string, email:string, age: number, marks:number){
        this.name = name
        this.email = email
        this.age = age
        this.marks = marks
    }
}
const rafi = new Student("Rafi", "rafi@gmail.com", 16, 200)
const sadiya = new Student("Sadiya", "sadiya@gmail.com", 19, 150)

console.log(rafi)

console.log(sadiya)