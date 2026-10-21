class User{
    private _name:string
    private _age:number
    private _email: string


    constructor(name:string, age:number, email: string){
        this._name = name
        this._age = age
        this._email = email
    }
    get Age(){
      return this._age
    }
    set Age(value:number){
        if(value<0 || value>100){
             throw new Error("Age is not valid!!")
        }
        this._age = value
    }
    
}



class Student extends User{
    private _fee : number;

    constructor(name:string, age:number, email: string, fee:number){
        super(name, age, email)
        this._fee = fee
    }
}
const student = new Student("Rafi", 16, "rafi@gmail.com", 300)

console.log(student)  //Student { _name: 'Rafi', _age: 16, _email: 'rafi@gmail.com', _fee: 300}


const user = new User("Abdul", 22, "abdul@gmail.com")
console.log(user)  //User { _name: 'Abdul', _age: 22, _email: 'abdul@gmail.com' }