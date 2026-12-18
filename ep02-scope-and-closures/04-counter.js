function createCounter() {
  let count = 0;
  return {
    increment() { count++; return count; },
    current() { return count; },
  };
}

const counter = createCounter();
counter.increment();
counter.increment();
console.log("current:", counter.current());
console.log("count from outside:", counter.count);

const other = createCounter();
console.log("other counter:", other.current());
