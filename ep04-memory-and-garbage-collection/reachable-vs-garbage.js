// Run with --expose-gc. An object is kept while something reachable still points at it.
let kept = { name: "kept" };
let dropped = { name: "dropped" };
const keptRef = new WeakRef(kept);
const droppedRef = new WeakRef(dropped);
const holder = [kept];
dropped = null;

setTimeout(() => {
  global.gc();
  console.log("kept:", keptRef.deref() === undefined ? "collected" : "still alive");
  console.log("dropped:", droppedRef.deref() === undefined ? "collected" : "still alive");
  console.log("holder still has it:", holder[0].name);
}, 0);
