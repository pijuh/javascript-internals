const chai = Promise.resolve("chai ready");
const mandazi = Promise.reject(new Error("mandazi sold out"));
const samosa = Promise.resolve("samosa ready");

Promise.all([chai, mandazi, samosa])
  .then((all) => console.log("all:", all))
  .catch((err) => console.log("all failed:", err.message));

Promise.allSettled([chai, mandazi, samosa]).then((results) => {
  for (const r of results) console.log(r.status, r.value ?? r.reason.message);
});
