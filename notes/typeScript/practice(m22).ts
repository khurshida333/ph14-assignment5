//1.variables(basic types)
//2.array
//3.function
//4.object
//5.some more basic types

const destination: string = 'Coxs Bazar';
const helicopters: number = 33;
const countries: string[] = ['France', 'Germany', 'Italy', 'Spain'];

function buyBook(title:string, price:number, discount?:number){
    if(discount === undefined) discount = 0;
    return `The book ${title} costs ${price - discount}`;
}

const tubeLight: { brand:string, color:string, price:number, isAvailable:true}=
{ brand:'Nike', color:'white', price:12.99, isAvailable:true}

