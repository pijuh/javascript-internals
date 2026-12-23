// A CommonJS file can load an ES module: require() for one without top-level await (Node 22.12+), or import().
const { chai } = require("../esm/price.mjs");
console.log("require(esm) gave chai:", chai);
import("../esm/counter.mjs").then((m) => console.log("import() gave count:", m.count));
