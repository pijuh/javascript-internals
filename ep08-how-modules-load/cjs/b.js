exports.name = "b";
const a = require("./a.js");
console.log("b.js sees a.name:", a.name, "| a.done:", a.done);
