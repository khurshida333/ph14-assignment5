// node .\dist\type\task-1.js

function getSignalStatus(strength: number): string {
 
    if(strength >=0 && strength <= 20) return "Weak";
    else if(strength >=21 && strength <= 50) return "Fair";
    else if(strength >= 51 && strength <= 80) return "Good";
    else{
        return "Excellent"
    }
}
console.log(getSignalStatus(10)); //Weak

 
console.log(getSignalStatus(35)); //Fair

 
console.log(getSignalStatus(65)); //Good

 
console.log(getSignalStatus(95)); //Excellent

console.log(getSignalStatus(20));  //Weak
console.log(getSignalStatus(21));  //Fair
console.log(getSignalStatus(80));  //Good
console.log(getSignalStatus(81));  //Excellent
