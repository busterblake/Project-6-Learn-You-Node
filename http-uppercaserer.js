




const http = require("http");


const server = http.createServer(function (request, response) {
  
  if (request.method !== "POST") {
    return response.end("Please send a POST request.\n");
  }

  
  request.on("data", function (chunk) {
    response.write(chunk.toString().toUpperCase());
  });

  
  request.on("end", function () {
    response.end();
  });
});

server.listen(Number(process.argv[2]));
