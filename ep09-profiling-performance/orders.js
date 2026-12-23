// 20,000 order ids, with repeats: the same customer can order many times.
function makeOrderIds(n) {
  const ids = [];
  for (let i = 0; i < n; i++) ids.push(`order-${(i * 7919) % (n / 2)}`);
  return ids;
}
module.exports = { makeOrderIds };
