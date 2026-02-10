"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class one {
    age;
    name;
    constructor(age, name) {
        this.age = age;
        this.name = name;
        this.age = age;
        this.name = name;
    }
    getFullDetails() {
        return `${this.age}${this.name}`;
    }
}
let person = new one(171280926, 'John');
console.log(person);
class two extends one {
    super() {
        two.constructor(this.name);
        return super.getFullDetails();
    }
}
let person2 = new two(78, "best");
console.log(person2);
//# sourceMappingURL=constructor.js.map