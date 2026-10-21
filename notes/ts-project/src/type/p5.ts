interface Summary{
    total:number;
    average:number;
}
function getQuizSummary(scores: number[]): Summary {
    if(scores.length === 0){
        return{
             total: 0, average: 0
        };
    }
    const total = scores.reduce((acc,score) => acc+score, 0);
    const average = total/scores.length;
    return {total, average};
}



// console.log(getQuizSummary([8, 9, 7, 10]));
// console.log(getQuizSummary([5, 5]));
// console.log(getQuizSummary([]));




//expected  Output
// { total: 34, average: 8.5 }
// { total: 10, average: 5 }
// { total: 0, average: 0 }

//my output
// { total: 34, average: 8.5 }
// { total: 10, average: 5 }
// { total: 0, average: 0 }