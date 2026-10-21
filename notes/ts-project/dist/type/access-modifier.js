"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BkashAccount {
    phone;
    balance;
    pin;
    history = [];
    constructor(phone, balance, pin) {
        this.phone = phone;
        this.balance = balance;
        this.pin = pin;
    }
    getBalance(pin) {
        if (this.pin === pin)
            return this.balance;
        return `PIN is wrong!`;
    }
}
const bkashAcc = new BkashAccount("013444345", 5000, 123);
console.log(bkashAcc.getBalance(123));
//# sourceMappingURL=access-modifier.js.map