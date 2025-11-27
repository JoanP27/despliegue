const date = Date.now().toLocaleString();

const express = require('express');
let app = express();
app.get('/bienvenida', (req, res) => {
    res.send('Hola, bienvenido/a');
});

app.get('/fecha', (req, res) => {
    res.send(date);
});

app.listen(8080);
