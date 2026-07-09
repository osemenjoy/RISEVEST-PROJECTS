const http = require("http")
const fs = require("fs")

const server = http.createServer(function (req, res) {
    if (req.method === 'POST') {
        let body = ""

        req.on("data", (chunk) => {
            body += chunk.toString()
        })

        req.on('end', () => {
            const upper = body.toUpperCase()
            console.log(upper);
            
            // // Send a response back
            res.writeHead(201, { 'Content-Type': 'text/plain' });
            res.end(upper);
        });
    }
})
server.listen(process.argv[2])