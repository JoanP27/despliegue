const mongoose = require('mongoose');

let comentarioSchema = new mongoose.Schema({
    fecha: {
        type: Date,
        required: true,
        default: Date.now()
    },
    nick: {
        type: String,
        trim: true,
        required: true,
    },
    texto: {
        type: String,
        trim: true
    }
});
let libroSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true,
        minlength: 3,
        trim: true
    },
    editorial: {
        type: String,
        unique: true,
        trim: true,
    },
    precio: {
        type: Number,
        min: 0,
        required: true
    },
    autor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'autores'
    },
    comentarios: [comentarioSchema]
});

export let Libro = mongoose.model("libro", libroSchema);


module.exports = mongoose.model("libro", libroSchema);
module.exports = mongoose.model("comentario", comentarioSchema);