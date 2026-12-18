function demo() {
  if (true) {
    var a = "var lives in the function";
    let b = "let lives in the block";
    const c = "const lives in the block";
  }
  console.log(a);
  console.log(typeof b, typeof c);
}

demo();
