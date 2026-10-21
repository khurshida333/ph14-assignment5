"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calculateWeeklyTotal(expenses) {
    if (expenses.length === 0)
        return 0;
    return expenses.reduce((total, num) => total + num, 0);
}
// console.log(calculateWeeklyTotal([200, 450, 100]))
// console.log(calculateWeeklyTotal([1000, 250]))
// console.log(calculateWeeklyTotal([]))
//# sourceMappingURL=p3.js.map