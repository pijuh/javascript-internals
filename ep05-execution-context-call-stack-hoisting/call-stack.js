// Each call adds a frame to the call stack. An error captures the frames at the moment it was made.
function inner() {
  const lines = new Error("trace").stack.split("\n").slice(1, 4);
  return lines.map((line) => line.trim().split(" ")[1]);
}

function middle() {
  return inner();
}

function outer() {
  return middle();
}

console.log(outer());
