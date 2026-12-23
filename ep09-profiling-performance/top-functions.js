// Read a .cpuprofile (the file DevTools opens) and list the functions with the most self time.
const fs = require("node:fs");
const file = process.argv[2];
const profile = JSON.parse(fs.readFileSync(file, "utf8"));
const interval = (profile.endTime - profile.startTime) / profile.samples.length / 1000; // ms per sample
const counts = new Map();
for (const id of profile.samples) counts.set(id, (counts.get(id) || 0) + 1);
const byName = new Map();
for (const node of profile.nodes) {
  const f = node.callFrame;
  const name = `${f.functionName || "(anonymous)"} ${f.url ? f.url.split("/").pop() + ":" + (f.lineNumber + 1) : ""}`.trim();
  byName.set(name, (byName.get(name) || 0) + (counts.get(node.id) || 0) * interval);
}
const total = [...byName.values()].reduce((a, b) => a + b, 0);
const top = [...byName].sort((a, b) => b[1] - a[1]).slice(0, 5);
for (const [name, ms] of top) console.log(`${ms.toFixed(1).padStart(7)} ms  ${((ms / total) * 100).toFixed(1).padStart(5)}%  ${name}`);
