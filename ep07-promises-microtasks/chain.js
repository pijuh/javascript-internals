const first = Promise.resolve(350);
const second = first.then((price) => price + 120);
const third = second.then((total) => {
  console.log("total:", total);
  return total * 2;
});

console.log("same promise?", first === second);
third.then((doubled) => console.log("doubled:", doubled));
