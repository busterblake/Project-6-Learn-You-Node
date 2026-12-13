
const http = require("http");

const server = http.createServer(function (request, response) {
  


  const url = new URL(request.url, "http://localhost");

  
  const date = new Date(url.searchParams.get("iso"));

  
  let result;

  if (url.pathname === "/api/parsetime") {
    result = {
      hour: date.getHours(),
      minute: date.getMinutes(),
      second: date.getSeconds(),
    };
  } else if (url.pathname === "/api/unixtime") {
    // getTime() gives milliseconds
    result = { unixtime: date.getTime() };
  }

  // answer 404.
  if (!result) {
    response.writeHead(404);
    return response.end();
  }

  // Success, status 200
  response.writeHead(200, { "Content-Type": "application/json" });
  response.end(JSON.stringify(result));
});

server.listen(Number(process.argv[2]));
