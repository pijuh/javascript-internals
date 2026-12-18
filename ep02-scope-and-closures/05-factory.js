function makeFormatter(currency) {
  return function format(amount) {
    return currency + " " + amount.toFixed(2);
  };
}

const kes = makeFormatter("KES");
const ngn = makeFormatter("NGN");

console.log(kes(1500));
console.log(ngn(1500));
