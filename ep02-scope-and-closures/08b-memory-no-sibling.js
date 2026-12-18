// Run with: node --expose-gc 08b-memory-no-sibling.js
const mb = () => (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(1) + " MB";

function makeHandlers() {
  const big = new Array(5_000_000).fill(7);
  console.log("  big built, length", big.length);
  const small = () => "I never touch big";
  return small;
}

global.gc();
console.log("baseline:      ", mb());

let keep = makeHandlers();
global.gc();
console.log("holding small: ", mb());
