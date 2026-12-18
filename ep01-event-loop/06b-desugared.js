function work() {
  console.log("2: work starts");
  return Promise.resolve(null).then(() => {
    console.log("4: work resumes after then");
  });
}

console.log("1: before call");
work();
console.log("3: after call");
