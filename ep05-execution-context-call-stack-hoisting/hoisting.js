// var is hoisted: the name exists before its line runs, but its value is undefined until then.
console.log(message);
var message = "hello";
console.log(message);

// A function declaration is hoisted with its body, so it can be called early.
console.log(typeof greet);
function greet() {
  return "hi";
}
console.log(greet());
