const mongoose = require('mongoose');
const playlistSchema = new mongoose.Schema({
  nombre:{
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  descripcion:{
    type: String,
    trim: true,
    default: ''
  },
  canciones: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cancion'
  }],
  usuarioId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  }
});

playlistSchema.index({ usuarioId: 1, nombre: 1 }, { unique: true });

module.exports = mongoose.model('Playlist', playlistSchema);