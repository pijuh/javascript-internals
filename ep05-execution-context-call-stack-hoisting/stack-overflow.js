// Every call needs a frame. Endless recursion fills the stack and throws RangeError.
function countDown(n) {
  return countDown(n + 1);
}

try {
  countDown(0);
} catch (err) {
  console.log(err.name + ": " + err.message);
}
