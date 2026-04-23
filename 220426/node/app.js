//traer el modulo de express
const  express = require ('express');
const path = require('path');
//creear una instancia de express
const app = express();
//el puerto para el servidor
const port = 3010;
//configurar el servidor para recibir datos en texto plano
app.get('/', (req, res) => {
    // res.send('Hola mundo');
    res.sendFile(path.join(__dirname, 'index.html'));
});
app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto http://localhost:${port}`);
});
