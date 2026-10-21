"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
function useState(initialValue) {
    let value = initialValue;
    function setValue(newValue) {
        value = newValue;
    }
    return [value, setValue];
}
useState("");
useState(0);
useState(false);
useState({ email: "", isLoggedIn: false });
useState(null);
//# sourceMappingURL=generics2.js.map