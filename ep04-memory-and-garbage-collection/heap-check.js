// Run with --expose-gc. Allocate a lot, drop it, and compare the heap before and after a collection.
function allocate() {
  const junk = [];
  for (let i = 0; i < 200000; i++) junk.push({ i, text: "item " + i });
  return junk.length;
}
global.gc();
const before = process.memoryUsage().heapUsed;
allocate();
const peak = process.memoryUsage().heapUsed;
global.gc();
const after = process.memoryUsage().heapUsed;
console.log("peak is higher than before:", peak > before);
console.log("heap after gc is lower than peak:", after < peak);
