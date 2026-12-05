const http = require('http');
const WebSocket = require('ws');
const port = process.env.PORT || 8080;

// Создаем HTTP сервер (чтобы UptimeRobot видел, что мы живы)
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Server is alive!');
});

// Привязываем WebSocket к этому же серверу
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
    console.log('Новый игрок подключился');
    ws.on('message', (message) => {
        wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    });
    ws.on('close', () => console.log('Игрок отключился'));
});

// Запускаем сервер
server.listen(port, () => {
    console.log('Сервер запущен на порту ' + port);
});
