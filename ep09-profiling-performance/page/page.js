// Report every long task: work that blocks the page for more than 50 ms.
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) console.log(`long task: ${Math.round(entry.duration)} ms`);
}).observe({ type: "longtask" });

const ids = [];
for (let i = 0; i < 20000; i++) ids.push(`order-${(i * 7919) % 10000}`);

function uniqueSlow(list) {
  const result = [];
  for (const id of list) if (!result.includes(id)) result.push(id);
  return result;
}
function uniqueFast(list) {
  return [...new Set(list)];
}

document.querySelector("#slow").addEventListener("click", () => {
  document.querySelector("#result").textContent = `Unique ids: ${uniqueSlow(ids).length} (slow)`;
});
document.querySelector("#fast").addEventListener("click", () => {
  document.querySelector("#result").textContent = `Unique ids: ${uniqueFast(ids).length} (fast)`;
});
