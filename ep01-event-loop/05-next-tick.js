setTimeout(() => console.log("4: setTimeout"), 0);
Promise.resolve().then(() => console.log("3: promise.then"));
process.nextTick(() => console.log("2: nextTick"));
console.log("1: sync");
