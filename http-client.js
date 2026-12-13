




const http = require("http");





http.get(process.argv[2], function (response) {


  // you need to set the encoding type to prevent any data issues
  response.setEncoding("utf8");

  // Each time new data arrives print it on its own line.
  response.on("data", function (chunk) {
    console.log(chunk);
  });

  // if there is any issues print the error
  response.on("error", console.error);
}).on("error", console.error); 
