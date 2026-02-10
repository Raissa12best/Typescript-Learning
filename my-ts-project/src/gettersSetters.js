"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User2 {
    _age = 0;
    get age() {
        return this._age;
    }
    set age(value) {
        if (value < 0) {
            throw new Error("Age can't be negative");
        }
        this._age = value;
    }
}
const user = new User2();
user.age = 20; // setter runs
console.log(user.age); // getter runs
// getter and setters may work also in plain objects
//# sourceMappingURL=gettersSetters.js.map