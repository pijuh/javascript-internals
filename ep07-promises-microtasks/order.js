console.log("A: sync start");
setTimeout(() => console.log("B: setTimeout"), 0);
Promise.resolve().then(() => console.log("C: promise then"));
queueMicrotask(() => console.log("D: queueMicrotask"));
process.nextTick(() => console.log("E: nextTick"));
console.log("F: sync end");
