console.log("1: sync");

setTimeout(() => console.log("5: setTimeout (task)"), 0);

Promise.resolve().then(() => console.log("3: promise.then (microtask)"));

queueMicrotask(() => console.log("4: queueMicrotask (microtask)"));

console.log("2: sync");
