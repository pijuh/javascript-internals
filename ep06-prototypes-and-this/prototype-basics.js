// Methods live on the prototype. Each object created with new links back to it.
function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  return this.name + " makes a sound";
};

const cat = new Animal("Cat");
console.log(cat.speak());
console.log("speak is on cat itself:", cat.hasOwnProperty("speak"));
console.log("name is on cat itself:", cat.hasOwnProperty("name"));
console.log("prototype link is Animal.prototype:", Object.getPrototypeOf(cat) === Animal.prototype);
