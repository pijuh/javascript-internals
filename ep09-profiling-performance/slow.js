const { makeOrderIds } = require("./orders.js");

// Keep the first copy of each id. includes() scans the whole result array every time.
function uniqueSlow(ids) {
  const result = [];
  for (const id of ids) {
    if (!result.includes(id)) result.push(id);
  }
  return result;
}

const ids = makeOrderIds(20_000);
console.time("uniqueSlow");
const unique = uniqueSlow(ids);
console.timeEnd("uniqueSlow");
console.log("unique ids:", unique.length);
