
const http = require("http");


const results = [];

let finishedCount = 0;


function printResults() {
  for (let i = 0; i < 3; i++) {
    console.log(results[i]);
  }
}


function getUrl(index) {
  http.get(process.argv[2 + index], function (response) {
    response.setEncoding("utf8");

    let allData = "";
    response.on("data", function (chunk) {
      allData += chunk;
    });

    response.on("error", console.error);

    response.on("end", function () {
      results[index] = allData; 
      finishedCount++;

      
      if (finishedCount === 3) {
        printResults();
      }
    });
  }).on("error", console.error);
}


for (let i = 0; i < 3; i++) {
  getUrl(i);
}
