function memoize(fn) {
  const cache = new Map();
  return function (n) {
    if (cache.has(n)) return cache.get(n);
    const result = fn(n);
    cache.set(n, result);
    return result;
  };
}

let calls = 0;
function slowSquare(n) {
  calls++;
  return n * n;
}

const fastSquare = memoize(slowSquare);
console.log(fastSquare(12), fastSquare(12), fastSquare(12));
console.log("slowSquare ran", calls, "time(s)");
