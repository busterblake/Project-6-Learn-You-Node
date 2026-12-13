


const fs = require("fs");


const contents = fs.readFileSync(process.argv[2]).toString();


const newlineCount = contents.split("\n").length - 1;

console.log(newlineCount);
