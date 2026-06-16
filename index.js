const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Server is working 🚀");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

