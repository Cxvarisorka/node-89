const http = require('http');
const usersRouter = require('./routers/users.router');

const CORS_HEADERS = {
    'Access-Control-Allow-Origin': 'http://localhost:5173',                 
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, DELETE',
    'Access-Control-Allow-Headers': 'Content-Type',   
    'Access-Control-Max-Age': '2592000' 
}

const server = http.createServer((req, res) => {
    let body = '';

    if (req.method === 'OPTIONS') {
        res.writeHead(204, CORS_HEADERS);
        res.end();
        return;
    }

    if (req.method === 'POST' || req.method === 'PUT') {
        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {
            req.body = JSON.parse(body);
            usersRouter(req, res);
        });
    } else {
        usersRouter(req, res);
    }
});

server.listen(3000);