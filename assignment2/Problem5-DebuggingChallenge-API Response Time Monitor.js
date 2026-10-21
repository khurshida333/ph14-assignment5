function averageResponseTime(times) {
  if (!Array.isArray(times) || times.length === 0 ) {
        return "Invalid";
   }
   
 let total = 0;
    for (let i = 0; i <= times.length-1; i++) {
      if (typeof times[i] !== "number") {
        return "Invalid";
      }
      else{
        total += times[i];
    }
    }
   
  return total / times.length;
}

// console.log(averageResponseTime([120, 200, 150, 130]));
// console.log(averageResponseTime([100, 100]));
// console.log(averageResponseTime([]));
// console.log(averageResponseTime("logs"));
// console.log(averageResponseTime([120, "200", 150]));