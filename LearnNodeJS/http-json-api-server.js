const http = require('http');

const server = http.createServer((req, res) => {
    const myUrl = new URL(req.url, `http://${req.headers.host}`);
    const iso = myUrl.searchParams.get('iso');
    const date = new Date(iso);
    let result;

    if (myUrl.pathname === '/api/parsetime') {
        result = {
            hour: date.getHours(),     
            minute: date.getMinutes(), 
            second: date.getSeconds()  
        };
    } 

    else if (myUrl.pathname === '/api/unixtime') {
        result = {
            unixtime: date.getTime()
        };
    }

    if (result) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify(result));
    }

    res.writeHead(404);
    res.end();
});

server.listen(process.argv[2]);