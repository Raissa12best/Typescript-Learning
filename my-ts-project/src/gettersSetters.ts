class User2 {
  private _age = 0;

  get age() {// reading the property of a class
    return this._age;
  }

  set age(value: number) {// assigning a value to a property of a class
    if (value < 0) {
      throw new Error("Age can't be negative");
    }
    this._age = value;
  }
}

const user = new User2();
user.age = 20;      // setter runs
console.log(user.age); // getter runs
// getter and setters may work also in plain objects