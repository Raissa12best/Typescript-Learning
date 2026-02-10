var User2 = /** @class */ (function () {
    function User2() {
        this._age = 0;
    }
    Object.defineProperty(User2.prototype, "age", {
        get: function () {
            return this._age;
        },
        set: function (value) {
            if (value < 0) {
                throw new Error("Age can't be negative");
            }
            this._age = value;
        },
        enumerable: false,
        configurable: true
    });
    return User2;
}());
var user = new User2();
user.age = 20; // setter runs
console.log(user.age); // getter runs
