// Run with: node --expose-gc 08-memory.js
const mb = () => (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(1) + " MB";

function makeHandlers() {
  const big = new Array(5_000_000).fill(7); // a large array
  const useBig = () => big.length;          // this closure uses big
  const small = () => "I never touch big";  // this one does not
  return small;                             // only small escapes
}

global.gc();
console.log("baseline:      ", mb());

let keep = makeHandlers();
global.gc();
console.log("holding small: ", mb());

keep = null;
global.gc();
console.log("after release: ", mb());
