function loadMenu() {
  return Promise.reject(new Error("menu.json not found"));
}

loadMenu().catch((err) => console.log("handled:", err.message));
setTimeout(() => console.log("the program keeps running"), 100);
