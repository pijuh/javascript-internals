setTimeout(() => console.log("timer"), 0);

Promise.resolve()
  .then(() => {
    console.log("micro 1");
    queueMicrotask(() => console.log("micro 3, queued by micro 1"));
  })
  .then(() => console.log("micro 2"));
