console.log("var before declaration:", early);
var early = 1;

try {
  console.log(late);
} catch (err) {
  console.log(err.name + ": " + err.message);
}
let late = 2;

try {
  console.log(typeof inZone);
} catch (err) {
  console.log("typeof in the TDZ -> " + err.name);
}
let inZone = 3;

console.log("after declaration:", late, inZone);
