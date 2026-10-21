function isElevatorSafe(weights) {
    if(!Array.isArray(weights)) {
       return "Invalid";
    }
  let totalWeight = 0;
  for(let i = 0; i < weights.length; i++) {
    if(typeof weights[i] !== 'number') {
      return "Invalid";
    }
    totalWeight += weights[i];
  }
  const maxWeight = 400;
  if(totalWeight <= maxWeight) {
    return true;
  } else {
    return false;
  }
}
// console.log(isElevatorSafe([60, 75, 50]));  // true
// console.log(isElevatorSafe([90, 100, 95, 120]));  // false
// console.log(isElevatorSafe([400]));  // false
// console.log(isElevatorSafe("60,75,50"));  // "Invalid"

