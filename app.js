const http = require('http');
const usersRouter = require('./routers/users.router');

const server = http.createServer((req, res) => {
    let body = '';

    if(req.method == 'POST' || req.method == 'PUT'){
        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {
            req.body = JSON.parse(body);
            usersRouter(req, res);
        });
    };
});

server.listen(3000);