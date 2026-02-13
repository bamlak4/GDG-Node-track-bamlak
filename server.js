// BASIC HTTP SERVER - PORT 3000
const http = require('http');

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    
    if (req.url === '/' && req.method === 'GET') {
        res.end(JSON.stringify({ message: 'Welcome to the Home Page' }));
    }
    else if (req.url === '/info' && req.method === 'GET') {
        res.end(JSON.stringify({ message: 'This is the information page' }));
    }
    else if (req.url === '/submit' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk.toString());
        req.on('end', () => {
            try {
                const jsonData = JSON.parse(body);
                res.end(JSON.stringify(jsonData));
            } catch {
                res.end(JSON.stringify({ error: 'Invalid JSON' }));
            }
        });
    }
    else {
        res.end(JSON.stringify({ error: 'Route not found' }));
    }
});

server.listen(3000, () => {
    console.log('✅ Server running on http://localhost:3000');
});