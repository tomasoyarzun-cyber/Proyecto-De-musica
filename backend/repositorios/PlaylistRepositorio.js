const Playlist = require('../modelos/Playlist');

class PlaylistRepositorio{
  async listarPorUsuario(usuarioId){
    const docs = await Playlist.find({ usuarioId }).lean();
    return docs.map((doc) => this.formatear(doc));
  }
  async obtenerPorId(id){
    const doc = await Playlist.findById(id).lean();
    return this.formatear(doc);
  }
  async crearPlaylist(datos){
    const doc = await Playlist.create(datos);
    return this.formatear(doc.toObject());
  }
  async actualizar(id, datos){
    const doc = await Playlist.findByIdAndUpdate(
      id,
      datos,
      { new: true, runValidators: true }
    ).lean();
    return this.formatear(doc);
  }
  async eliminar(id){
    const doc = await Playlist.findByIdAndDelete(id);
    return doc !== null;
  }
  async listar(){
    const docs = await Playlist.find().lean();
    return docs.map((doc) => this.formatear(doc));
  }
  formatear(doc){
    if (!doc) return null;
    const { _id, __v, ...resto } = doc;
    return { id: _id.toString(), ...resto };
  }
}

module.exports = PlaylistRepositorio;