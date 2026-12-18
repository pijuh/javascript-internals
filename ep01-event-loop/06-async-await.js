async function work() {
  console.log("2: work starts");
  await null;
  console.log("4: work resumes after await");
}

console.log("1: before call");
work();
console.log("3: after call");
