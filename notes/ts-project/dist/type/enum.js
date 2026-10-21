"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Day;
(function (Day) {
    Day[Day["Saturday"] = 0] = "Saturday";
    Day[Day["Sunday"] = 1] = "Sunday";
    Day[Day["Monday"] = 2] = "Monday";
    Day[Day["Tuesday"] = 3] = "Tuesday";
    Day[Day["Wednesday"] = 4] = "Wednesday";
    Day[Day["Thursday"] = 5] = "Thursday";
    Day[Day["Friday"] = 6] = "Friday";
})(Day || (Day = {})); //0,1,2,3,4,5,6
let offDay = Day.Sunday;
console.log(Day.Thursday); //5
if (offDay === Day.Sunday || offDay === Day.Friday) {
}
var Roles;
(function (Roles) {
    Roles["Admin"] = "Admin";
    Roles["Moderator"] = "Moderator";
    Roles["Guest"] = "Guest";
})(Roles || (Roles = {}));
console.log(Roles.Admin);
console.log(Roles.Moderator);
console.log(Roles.Guest);
const nandu = {
    name: 'chandu',
    role: Roles.Moderator
};
console.log(nandu);
var Priority;
(function (Priority) {
    Priority[Priority["Low"] = 0] = "Low";
    Priority[Priority["Moderate"] = 1] = "Moderate";
    Priority[Priority["Medium"] = 2] = "Medium";
    Priority[Priority["High"] = 3] = "High";
    Priority[Priority["Urgent"] = 4] = "Urgent";
})(Priority || (Priority = {}));
//# sourceMappingURL=enum.js.map