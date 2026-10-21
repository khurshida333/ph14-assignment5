const studentName = "John";
const age = 20;

function greet(name: string, age: number): string {
    return `Hello ${name}! You are ${age} years old.`;
}

console.log(greet(studentName, age));