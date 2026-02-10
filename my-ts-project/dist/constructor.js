var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var one = /** @class */ (function () {
    function one(age, name) {
        this.age = age;
        this.name = name;
        this.age = age;
        this.name = name;
    }
    one.prototype.getFullDetails = function () {
        return "".concat(this.age).concat(this.name);
    };
    return one;
}());
var person = new one(171280926, 'John');
console.log(person);
var two = /** @class */ (function (_super) {
    __extends(two, _super);
    function two() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    two.prototype.super = function () {
        two.constructor(this.name);
        return _super.prototype.getFullDetails.call(this);
    };
    return two;
}(one));
var person2 = new two(78, "best");
console.log(person2);
