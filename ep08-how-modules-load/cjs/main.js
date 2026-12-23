console.log("main.js: before require");
const first = require("./price.js");
const second = require("./price.js");
console.log("main.js: after require");
console.log("chai:", first.chai, "| same object?", first === second);
