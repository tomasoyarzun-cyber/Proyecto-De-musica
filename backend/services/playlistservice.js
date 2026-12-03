const {
  DatosInvalidos,
  PlaylistNoEncontrada,
  AccesoDenegado
} = require('../errores/errores');

const ID_VALIDO = /^[0-9a-fA-F]{24}$/;

class PlaylistService{
  constructor(playlistRepo){
    if (!playlistRepo) {
      throw new Error('PlaylistService requiere un repositorio');
    }
    this.playlistRepo = playlistRepo;
  }

  _validar(datos, completo){
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)){
      throw new DatosInvalidos('El cuerpo debe ser un objeto JSON');
    }
    const payload = {};

    if (datos.nombre === undefined){
      if (completo) throw new DatosInvalidos('Falta el campo nombre');
    } else {
      if (typeof datos.nombre !== 'string' || datos.nombre.trim() === ''){
        throw new DatosInvalidos('El nombre debe ser un texto no vacío');
      }
      if (datos.nombre.trim().length > 100){
        throw new DatosInvalidos('El nombre no puede superar los 100 caracteres');
      }
      payload.nombre = datos.nombre.trim();
    }

    if (datos.descripcion === undefined){
      if (completo) payload.descripcion = '';
    } else{
      if (typeof datos.descripcion !== 'string'){
        throw new DatosInvalidos('La descripción debe ser un texto');
      }
      payload.descripcion = datos.descripcion.trim();
    }

    if (datos.canciones === undefined){
      if (completo) payload.canciones = [];
    } else {
      if (!Array.isArray(datos.canciones) || !datos.canciones.every((c) => typeof c === 'string' && ID_VALIDO.test(c))){
        throw new DatosInvalidos('canciones debe ser una lista de ids válidos');
      }
      payload.canciones = datos.canciones;
    }

    if (!completo && Object.keys(payload).length === 0){
      throw new DatosInvalidos('Debes enviar al menos un campo para modificar');
    }
    return payload;
  }

  async _obtenerPropia(id, usuarioId){
    const playlist = await this.playlistRepo.obtenerPorId(id);
    if (!playlist) throw new PlaylistNoEncontrada(id);
    if (playlist.usuarioId !== String(usuarioId)) throw new AccesoDenegado();
    return playlist;
  }
  async listar(usuarioId){
    return this.playlistRepo.listarPorUsuario(usuarioId);
  }
  async obtenerPorId(id, usuarioId){
    return this._obtenerPropia(id, usuarioId);
  }
  async crear(datos, usuarioId){
    const payload = this._validar(datos, true);
    return this.playlistRepo.crearPlaylist({ ...payload, usuarioId });
  }
  async actualizar(id, datos, usuarioId, parcial = false){
    await this._obtenerPropia(id, usuarioId);
    const payload = this._validar(datos, !parcial);
    const actualizada = await this.playlistRepo.actualizar(id, payload);
    if (!actualizada) throw new PlaylistNoEncontrada(id);
    return actualizada;
  }
  async eliminar(id, usuarioId){
    await this._obtenerPropia(id, usuarioId);
    const eliminada = await this.playlistRepo.eliminar(id);
    if (!eliminada) throw new PlaylistNoEncontrada(id);
  }
}

module.exports = PlaylistService;