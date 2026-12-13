
const fs = require("fs");


fs.readFile(process.argv[2], "utf8", function (err, contents) {

  if (err) {
    return console.error(err);
  }


  const newlineCount = contents.split("\n").length - 1;
  console.log(newlineCount);
});
