const { makeOrderIds } = require("./orders.js");

// A Set remembers what it has seen, and checking it does not scan anything.
function uniqueFast(ids) {
  const seen = new Set();
  const result = [];
  for (const id of ids) {
    if (!seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  return result;
}

const ids = makeOrderIds(20_000);
console.time("uniqueFast");
const unique = uniqueFast(ids);
console.timeEnd("uniqueFast");
console.log("unique ids:", unique.length);
