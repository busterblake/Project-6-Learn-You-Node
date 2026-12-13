

const fs = require("fs");
const path = require("path");


module.exports = function (folder, extension, callback) {
  fs.readdir(folder, function (err, files) {
  
    if (err) {
      return callback(err);
    }

   
    const matches = files.filter(function (file) {
      return path.extname(file) === "." + extension;
    });

    
    callback(null, matches);
  });
};
