function greet(name) {
  console.log("3. inside greet");
  return "Hello, " + name;
}

function main() {
  console.log("2. inside main");
  const message = greet("Seeker");
  console.log("4. back in main:", message);
}

console.log("1. script starts");
main();
console.log("5. script ends");
