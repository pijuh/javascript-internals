// The value of this depends on how a function is called, not on where it was written.
// This file is not strict mode, so a plain call gets the global object as this.
const kettle = {
  brand: "Pijuh",
  show() {
    return this.brand;
  },
  arrowShow: () => this.brand,
};

console.log("method call:", kettle.show());
const detached = kettle.show;
console.log("detached call:", detached());
console.log("arrow function:", kettle.arrowShow());
console.log("call with an explicit this:", detached.call(kettle));
