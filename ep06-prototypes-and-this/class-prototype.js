// A class is a tidier way to write a constructor and its prototype methods.
class Kettle {
  constructor(brand) {
    this.brand = brand;
  }
  describe() {
    return `${this.brand} kettle`;
  }
}

const kettle = new Kettle("Pijuh");
console.log(kettle.describe());
console.log("describe is a function on the prototype:", typeof Kettle.prototype.describe);
console.log("prototype names:", Object.getOwnPropertyNames(Kettle.prototype));
