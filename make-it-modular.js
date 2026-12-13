

const filterFolder = require("./mymodule.js");

filterFolder(process.argv[2], process.argv[3], function (err, list) {
  if (err) {
    return console.error("Something went wrong:", err);
  }

 
  list.forEach(function (file) {
    console.log(file);
  });
});
