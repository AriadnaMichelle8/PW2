const http = require('http');
//Definir el puerto 
const PORT = 3009;
//crear el servidor
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hola mundo'); 
});
// escuchar el servidor en el puerto
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
