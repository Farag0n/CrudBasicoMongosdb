const mongoose = require('mongoose');

const cliente = new mongoose.Schema({
    nombre: String,
    edad: Number,
    direccion: String,
    hobbies: Array,
});

module.exports = mongoose.model("cliente",cliente);
