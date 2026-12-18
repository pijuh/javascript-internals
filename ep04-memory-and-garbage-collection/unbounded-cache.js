// Common mistake: a cache that only grows. Every entry stays reachable, so none can be collected.
const cache = [];
for (let i = 0; i < 10000; i++) {
  cache.push({ id: i, payload: new Array(100).fill(i) });
}
console.log("unbounded cache entries:", cache.length);

// A bounded version keeps only the newest 100 entries, so older ones can be collected.
const bounded = [];
for (let i = 0; i < 10000; i++) {
  bounded.push({ id: i, payload: new Array(100).fill(i) });
  if (bounded.length > 100) bounded.shift();
}
console.log("bounded cache entries:", bounded.length, "newest id:", bounded[bounded.length - 1].id);
