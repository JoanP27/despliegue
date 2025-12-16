const date = Date.now().toLocaleString();

const express = require('express');

const mongoose = require('mongoose');
const Autor = require("./models/autor");

// Simplemente la cadena de conexión
mongoose.connect('mongodb://127.0.0.1:27017/contactos')
    .then(() => console.log('Conectado a MongoDB'))
    .catch(err => console.error('Error al conectar:', err));

let app = express();
app.use(express.json());
app.get('/bienvenida', (req, res) => {
    res.send('Hola, bienvenido/a');
});

app.get('/fecha', (req, res) => {
    res.send(date);
});
app.post('/autores', async (req, res) => {
    try{
        let autor = new Autor({
            nombre: req.body.nombre,
            anyoNacimiento: req.body.anyoNacimiento
        });
        const resultado = autor.save().then(resultat => {
            res.status(200)
            .send({ok: true, resultat: resultat});
        }).catch(error => {
         res.status(400)
           .send({ok: false, 
                  error: "Error afegint contacte"});
           });
    }catch(ex)
    {
        console.error(ex)
        res.status(400).send()
    }
})
app.get('/autores', async (req, res) => {
    try{
        let autor = new Autor({
            nombre: req.body.nombre,
            anyoNacimiento: req.body.anyoNacimiento
        });
        const resultado = Autor.find().then(resultado => {
            res.status(200)
            .send({ok: true, resultat: resultado});
        }).catch(error => {
         res.status(400)
           .send({ok: false, 
                  error: "Error afegint contacte"});
           });
    }catch(ex)
    {
        console.error(ex)
        res.status(400).send()
    }
})
app.post('/contactos', (req, res) => {
    try
    {
        let contacto = {
            nombre: req.body.nombre,
            telefono: req.body.telefono,
            edad: req.body.edad
        };

        res.status(200)
           .send(JSON.stringify(contacto));
    }
    catch(ex)
    {
        console.error(ex)
        res.status(400).send()
    }
});

app.listen(8080, () => console.log("escuchando en 3000"));
