function schedule(n) {
  setTimeout(() => console.log("function fix:", n), 0);
}

for (var i = 0; i < 3; i++) {
  schedule(i);
}
