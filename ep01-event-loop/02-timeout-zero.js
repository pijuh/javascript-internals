console.log("A: sync start");

setTimeout(() => {
  console.log("C: timeout callback");
}, 0);

console.log("B: sync end");
