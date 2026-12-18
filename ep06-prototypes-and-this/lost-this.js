// Common mistake: passing a method as a callback loses its this. The method logs what it sees.
const kettle = {
  brand: "Pijuh",
  show() {
    console.log("brand is " + this.brand);
  },
};

setTimeout(kettle.show, 0);
setTimeout(() => kettle.show(), 0);
