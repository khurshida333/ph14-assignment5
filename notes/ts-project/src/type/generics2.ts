// function useState(initialValue){
//     let value = initialValue;
//     function setValue(newValue){
//         value = newValue;
//     }
//     return [value, setValue]
// }
// const [vlue, s_vlue] = useState(0);
// console.log(vlue);
// console.log(s_vlue);

function useState<T>(initialValue: T): [T, (newValue: T) => void] {
   let value = initialValue;
   
   function setValue(newValue: T){
    value = newValue;
   }
   return [value, setValue]
}
useState<string>("")
useState<number>(0)
useState<boolean>(false)

interface User{
    email: string,
    isLoggedIn: boolean
}
useState<User>({email: "", isLoggedIn: false})
useState<User | null>(null)