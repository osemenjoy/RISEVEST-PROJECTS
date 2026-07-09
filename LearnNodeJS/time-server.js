const net = require('net')

function formatDate(date) {

    const pad = (num) => String(num).padStart(2, '0');

    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1); // Months are 0-based
    const day = pad(date.getDate());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

const now = new Date()
const server = net.createServer(function (socket) {
    // console.log(formatDate(now))

    // write to socket
    data = socket.end(`${formatDate(now)}\n`)
})
server.listen(process.argv[2])