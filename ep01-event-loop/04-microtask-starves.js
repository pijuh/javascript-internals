setTimeout(() => console.log("timeout finally runs"), 0);

let count = 0;
function again() {
  count++;
  if (count < 100000) {
    queueMicrotask(again);
  } else {
    console.log("microtasks done:", count);
  }
}
queueMicrotask(again);
