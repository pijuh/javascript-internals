const http = require("node:http");

const server = http.createServer((req, res) => {
  if (req.url === "/block") {
    const start = Date.now();
    while (Date.now() - start < 2000) {} // 2 seconds of pure CPU
    res.end("block done\n");
  } else {
    res.end("fast\n");
  }
});

server.listen(3000, () => console.log("listening on 3000"));
