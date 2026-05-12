const mongoose = require('mongoose');

// Definir el Schema para la mascota
const petSchema = new mongoose.Schema({
    name: { type: String, required: true },
    species: { type: String, required: true },
    age: { type: Number, required: true },
    mood: { type: String, enum: ['happy', 'sad', 'neutral'], default: 'neutral' }
});

// Creamos y exportamos el modelo 
module.exports = mongoose.model('Pet', petSchema);