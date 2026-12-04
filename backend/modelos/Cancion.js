const mongoose = require('mongoose');
const cancionSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true,
    trim: true
  },
  artista: {
    type: String,
    required: true,
    trim: true
  },
  genero: {
    type: String,
    required: true,
    trim: true
  },
    anio: {
    type: Number,
    required: true
  },
  src: {
    type: String,
    trim: true,
    default: ''
  }
});
module.exports = mongoose.model('Cancion', cancionSchema);