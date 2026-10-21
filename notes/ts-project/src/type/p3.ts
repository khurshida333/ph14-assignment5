function calculateWeeklyTotal(expenses: number[]): number {
    if(expenses.length === 0) return 0;
    return expenses.reduce((total:number, num:number)=>total+num, 0)
}


// console.log(calculateWeeklyTotal([200, 450, 100]))
// console.log(calculateWeeklyTotal([1000, 250]))
// console.log(calculateWeeklyTotal([]))