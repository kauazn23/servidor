const http = require('node:http')

const porta = 3000

const server = http.createServer();

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Olá, mundo!')
});

server.listen(3000, ()=> {
    console.log(`Servidor rodando em http://localhost:3000`)
});