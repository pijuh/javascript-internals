const start = Date.now();

setTimeout(() => {
  console.log(`timer asked for 100 ms, ran after ${Date.now() - start} ms`);
}, 100);

// Busy loop: keeps the call stack full for about 1 second
while (Date.now() - start < 1000) {}

console.log(`loop finished at ${Date.now() - start} ms`);
