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
const user = new User("Abdul", 22, "abdul@gmail.com")
user.Age = 30
console.log(user.Age)