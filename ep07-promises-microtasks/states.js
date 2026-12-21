const pending = new Promise(() => {});
const fulfilled = Promise.resolve(42);
const rejected = Promise.reject(new Error("no chai left"));
rejected.catch(() => {}); // handled, so Node does not stop

console.log(pending);
console.log(fulfilled);
console.log(rejected);
