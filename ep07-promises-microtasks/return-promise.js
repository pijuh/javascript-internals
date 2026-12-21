// Returning a promise from then() costs extra microtask turns.
Promise.resolve()
  .then(() => "plain value")
  .then((v) => console.log("A:", v));

Promise.resolve()
  .then(() => Promise.resolve("promise"))
  .then((v) => console.log("B:", v));

Promise.resolve()
  .then(() => console.log("tick 1"))
  .then(() => console.log("tick 2"))
  .then(() => console.log("tick 3"))
  .then(() => console.log("tick 4"));
