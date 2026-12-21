function loadMenu() {
  return Promise.reject(new Error("menu.json not found"));
}

loadMenu(); // Mistake: nobody handles the rejection
setTimeout(() => console.log("this line never runs"), 100);
