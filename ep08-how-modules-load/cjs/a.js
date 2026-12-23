exports.name = "a";
const b = require("./b.js");
console.log("a.js sees b.name:", b.name);
exports.done = true;
