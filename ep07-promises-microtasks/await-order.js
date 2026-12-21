async function brew() {
  console.log("2: brew starts");
  await null;
  console.log("4: brew resumes after await");
}

console.log("1: before");
brew();
console.log("3: after brew() returned");
