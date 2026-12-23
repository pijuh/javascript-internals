// Measure the same work several times. The first run includes warm-up: parsing and V8's optimizer.
function sumPrices(prices) {
  let total = 0;
  for (const p of prices) total += p;
  return total;
}

const prices = Array.from({ length: 1_000_000 }, (_, i) => i % 500);
for (let run = 1; run <= 4; run++) {
  const start = performance.now();
  sumPrices(prices);
  console.log(`run ${run}: ${(performance.now() - start).toFixed(2)} ms`);
}
