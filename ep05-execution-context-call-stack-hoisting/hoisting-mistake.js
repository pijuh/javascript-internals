// Common mistake: a function expression is not hoisted with its body. Only the var name is.
try {
  sayHi();
} catch (err) {
  console.log(err.name + ": " + err.message);
}

var sayHi = function () {
  return "hi there";
};
console.log(sayHi());
