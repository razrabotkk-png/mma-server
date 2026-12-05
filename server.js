const WebSocket = require('ws');
const port = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port: port });

console.log('Сервер запущен на порту ' + port);

wss.on('connection', (ws) => {
    console.log('Новый игрок подключился');
    
    ws.on('message', (message) => {
        wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    });
    
    ws.on('close', () => {
        console.log('Игрок отключился');
    });
});
