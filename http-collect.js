



const http = require("http");

http.get(process.argv[2], function (response) {
  response.setEncoding("utf8");

  // Start with an empty string
  let allData = "";

  response.on("data", function (chunk) {
    allData += chunk;
  });

  response.on("error", console.error);


  
  response.on("end", function () {
    console.log(allData.length); // how many characters
    console.log(allData);        // the full text
  });
}).on("error", console.error);
