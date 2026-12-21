// Your turn: predict the order of all six lines before you run this file.
setTimeout(() => console.log("1"), 0);

async function main() {
  console.log("2");
  await Promise.resolve();
  console.log("3");
}

Promise.resolve().then(() => console.log("4"));
main();
process.nextTick(() => console.log("5"));
console.log("6");
