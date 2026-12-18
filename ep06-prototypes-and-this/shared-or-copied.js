// Shared: the method lives on the prototype, so every animal uses one function.
function SharedAnimal(name) {
  this.name = name;
}
SharedAnimal.prototype.speak = function () {
  return this.name + " speaks";
};

// Copied: the method is created again for every object.
function CopiedAnimal(name) {
  this.name = name;
  this.speak = function () {
    return this.name + " speaks";
  };
}

const a = new SharedAnimal("A");
const b = new SharedAnimal("B");
console.log("shared method is the same function:", a.speak === b.speak);

const c = new CopiedAnimal("C");
const d = new CopiedAnimal("D");
console.log("copied methods are the same function:", c.speak === d.speak);
console.log(a.speak(), "|", d.speak());
