
const net = require("net");


function twoDigits(number) {
  return String(number).padStart(2, "0");
}


function currentTime() {
  const now = new Date();
  const year = now.getFullYear();





  const month = twoDigits(now.getMonth() + 1);
  const day = twoDigits(now.getDate());
  const hours = twoDigits(now.getHours()); // 24-hour clock, 0-23
  const minutes = twoDigits(now.getMinutes());

  return year + "-" + month + "-" + day + " " + hours + ":" + minutes;
}

const server = net.createServer(function (socket) {

  socket.end(currentTime() + "\n");
});


server.listen(Number(process.argv[2]));
