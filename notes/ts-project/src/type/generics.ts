interface Response<T>{
    data: T;
    status: number;
}

const transactionResponse: Response<string> = {
    data: "Transaction Successful",
    status: 200
}
const transactionStatus: Response<boolean>={
    data:false,
    status: 200
}
const transactionAmount: Response<number>={
    data:215,
    status: 401
}

function getLength<item>(array: item[]): number{
    return array.length;
}
getLength<string>(["", "", "me"])
getLength<number>([4, 6])