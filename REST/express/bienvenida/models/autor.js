const mongoose = require('mongoose');

let autorSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        unique: true,
        minlength: 1,
        trim: true
    },
    anyoNacimiento: {
        type: Number,
        min: 0,
        max: 2025
    }
});

module.exports = mongoose.model("autores", autorSchema);
