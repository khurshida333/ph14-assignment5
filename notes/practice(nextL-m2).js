let students = [
    { id: 101, name: "Murshida", age: 26, department: "CSE" },
    { id: 102, name: "Rafi", age: 22, department: "EEE" },
];
function addStudent(name, age, dept) {
    let newId = students.length > 0 ? students[students.length - 1].id + 1 : 103;
    let newStudent = { id: newId, name: name, age: age, department: dept };

    students.push(newStudent);
    console.log("student added successfully");
}

addStudent("koli", 20, "social science");
console.table(students);

function getAll(){
    for(const student of students){
        console.log(student);
    }
}

getAll();

function findStudent(id){
    let foundstdnt = null;

    for(const student of students){
        if(student.id === id){
            foundstdnt = student;
            break;
        }
    }
    if(foundstdnt){
        console.log("Found Student: ", foundstdnt);
    }
    else{
        console.log("404 not found");
    }
}
findStudent(102);


function deleteStudent(id){
    let targetStdnt = null;

    for(let i=0; i<students.length; i++){
        if(students[i].id === id){
            targetStdnt = students[i];
            break;
        }
    }
    if(targetStdnt){
        let deleted = students.splice(targetStdnt, 1);
        console.log(`Successfully deleted ${deleted[0].name} Id: ${deleted[0].id}`);
    }
    else{
        console.log("404 not found");
    }
}
deleteStudent(102);
getAll();

// function isValidPrice (price) {return typeof price === 'number' && price > 0;}

// function isValidEmail (email) {return email.includes('@') && email.includes('.');}

// function calculateDiscount (price, discountPercent) {
//     if(!isValidPrice(price)) { return 0; }
//     let discountAmount = (price * discountPercent) / 100;
//     return price - discountAmount;
// }

// function calculateFinalBill (price, vatPercentae = 15){
//     let vat = (price * vatPercentae) / 100;
//     return price + vat;

// }
// function formatBDT (amount) {
//     return `${amount.toFixed(2)} BDT`;  
// }

// function capitalized (str) {
//     return str.charAt(0).toUpperCase() + str.slice(1);
// }

// function processOrder (user, itemPrice, discountCode){
//    console.log(`--- process order for ${capitalized(user.name)} ---`);

//    if(!isValidEmail(user.email)) {
//     console.log('Error: Invalid user email');
//     return;
//    }
//    let currentPrice = itemPrice;
//    if(discountCode == "NLB") {
//     currentPrice = calculateDiscount(itemPrice, 20);
//     console.log('20% discount applied');
//    }
//    let totalBill = calculateFinalBill(currentPrice);
//    console.log("Final amount to pay: ",  formatBDT(totalBill));
//    console.log(`Order completed successfully for ${capitalized(user.name)}`);
// }

// let user1 = { name: "murshida",email: "murshida.ph@gmail.com"}


// processOrder(user1, 2000, "NLB");



