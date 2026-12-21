// A microtask that keeps queueing microtasks: the timer cannot run until the queue is empty.
const start = Date.now();
setTimeout(() => console.log(`timer ran after ${Date.now() - start} ms`), 0);

let count = 0;
function again() {
  count++;
  if (count < 1_000_000) queueMicrotask(again);
  else console.log(`${count} microtasks done`);
}
queueMicrotask(again);
