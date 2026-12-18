const place = "global";

function showPlace() {
  console.log("showPlace sees:", place);
}

function run() {
  const place = "inside run";
  showPlace();
}

run();
