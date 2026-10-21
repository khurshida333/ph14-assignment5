function getAgeRatingAccess(age:number):string{
    if(age<7) return "E";
    else if(age <=7 || age<= 12) return "E10";
    else if(age <=13 || age<= 16) return "T";
    else{
        return "Mature";
    }
}
console.log(getAgeRatingAccess(5)) //E
console.log(getAgeRatingAccess(10)) //E10
console.log(getAgeRatingAccess(15)) //T
console.log(getAgeRatingAccess(20)) //Mature