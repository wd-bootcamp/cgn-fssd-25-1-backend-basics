import { createServer } from "node:http";
import { readFileSync } from "node:fs";
const server = createServer((request, response) => {
  if (request.url === "/") {
    const content = readFileSync("./index.html");
    response.end(content);
    return;
  }

  if (request.url === "/hello") {
    response.end("hello world");
    return;
  }

  if (request.url === "/bye") {
    response.end("Bye world");
    return;
  }

  if (request.url === "/api") {
    const userObject = {
      name: "Julius",
      role: "admin",
    };

    response.setHeader("Content-Type", "application/json");
    response.end(JSON.stringify(userObject));
    return;
  }

  response.statusCode = 404;
  response.end("Page not found");
});

const port = 3000;

server.listen(port);
