// Run with --expose-gc. A WeakRef does not keep its target alive.
let big = { name: "big object", data: new Array(1000).fill(0) };
const ref = new WeakRef(big);
big = null;

setTimeout(() => {
  global.gc();
  console.log(ref.deref() === undefined ? "collected" : "still alive");
}, 0);
