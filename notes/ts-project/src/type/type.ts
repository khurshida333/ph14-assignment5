type Gender = "Male" | "Female" | "Other";
type student = {
    name: string;
    roll: number;
    major: string;
    gpa?: number;
    gender?: Gender;
}


const robin: student = {
    name:"Robin",
    roll:1,
    major:"Computer Science",
    gpa:3.8,
} 

const tobin: student={
    name: "Tobin",
    roll: 3,
    major: "Software Engineering",
    gpa: 3.9,
} 