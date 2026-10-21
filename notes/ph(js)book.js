// math.js
export function add(a, b) {
 return a + b;
}

export function multiply(a, b) {
 return a * b;
}


// main.js
import { add, multiply } from './math.js';

console.log(add(2, 3));
console.log(multiply(4, 5));

//Output
// 5
// 20


// greeting.js
export default function greet() {
  return "Hello, World!";
}

// main.js
import specialGreet from './greeting.js';
console.log(specialGreet ()); 

//Output: Hello, World!


import { add as sum, multiply as mult } from './math.js';

console.log(sum(5, 3));
console.log(mult (5, 3));
