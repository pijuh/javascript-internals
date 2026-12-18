// %HaveSameMap is a V8 debugging helper. Run with --allow-natives-syntax.
function makePoint(x, y) {
  return { x, y };
}

const a = makePoint(1, 2);
const b = makePoint(3, 4);
const c = { y: 5, x: 6 };
const d = { x: 7 };
d.y = 8;

console.log("a and b same map:", %HaveSameMap(a, b));
console.log("a and c same map:", %HaveSameMap(a, c));
console.log("a and d same map:", %HaveSameMap(a, d));
