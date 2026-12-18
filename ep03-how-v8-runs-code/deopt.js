function add(a, b) {
  return a + b;
}

let sum = 0;
for (let i = 0; i < 1000; i++) {
  sum = add(sum, 1);
}
console.log("numbers:", sum);
console.log("strings:", add("x", "y"));
