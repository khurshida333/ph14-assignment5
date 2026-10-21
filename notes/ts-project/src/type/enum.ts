enum Day {
    Saturday,
    Sunday,
    Monday,
    Tuesday,
    Wednesday,
    Thursday,
    Friday
}//0,1,2,3,4,5,6
let offDay = Day.Sunday
console.log(Day.Thursday)//5


if(offDay === Day.Sunday || offDay === Day.Friday){

}

enum Roles{
    Admin = "Admin",
    Moderator = "Moderator",
    Guest = "Guest"
}
console.log(Roles.Admin)
console.log(Roles.Moderator)
console.log(Roles.Guest)

const nandu = {
    name: 'chandu',
    role: Roles.Moderator
}

console.log(nandu)

enum Priority {
    Low,
    Moderate,
    Medium,
    High,
    Urgent
}