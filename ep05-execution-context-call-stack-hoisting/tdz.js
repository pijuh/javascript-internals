// let is hoisted too, but it stays uninitialised until its line runs. Using it earlier throws.
try {
  console.log(count);
} catch (err) {
  console.log(err.name + ": " + err.message);
}
let count = 3;
console.log(count);
