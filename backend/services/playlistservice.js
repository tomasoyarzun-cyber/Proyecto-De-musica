class PlaylistService {
  constructor(playlistRepo) {
    this.playlistRepo = playlistRepo;
  }

  async listar(usuarioId) {
    if (usuarioId) {
      return await this.playlistRepo.listarPorUsuario(usuarioId);
    }
    return await this.playlistRepo.listar();
  }

  async obtenerPorId(id) {
    const playlist = await this.playlistRepo.obtenerPorId(id);
    if (!playlist) {
      const err = new Error('Playlist no encontrada');
      err.status = 404;
      throw err;
    }
    return playlist;
  }

  async crear(datos) {
    if (!datos || typeof datos.nombre !== 'string' || !datos.nombre.trim()) {
      const err = new Error('Datos o identificador inválidos');
      err.status = 400;
      throw err;
    }

    return await this.playlistRepo.crearPlaylist({
      ...datos,
      nombre: datos.nombre.trim()
    });
  }

  async actualizar(id, datos, parcial = false) {
    if (!datos || typeof datos !== 'object' || Object.keys(datos).length === 0) {
      const err = new Error('Datos o identificador inválidos');
      err.status = 400;
      throw err;
    }

    if (!parcial && (typeof datos.nombre !== 'string' || !datos.nombre.trim())) {
      const err = new Error('Datos o identificador inválidos');
      err.status = 400;
      throw err;
    }

    const payload = { ...datos };
    if (payload.nombre !== undefined) {
      if (typeof payload.nombre !== 'string' || !payload.nombre.trim()) {
        const err = new Error('Datos o identificador inválidos');
        err.status = 400;
        throw err;
      }
      payload.nombre = payload.nombre.trim();
    }

    const actualizada = await this.playlistRepo.actualizar(id, payload);
    if (!actualizada) {
      const err = new Error('Playlist no encontrada');
      err.status = 404;
      throw err;
    }
    return actualizada;
  }

  async eliminar(id) {
    const eliminada = await this.playlistRepo.eliminar(id);
    if (!eliminada) {
      const err = new Error('Playlist no encontrada');
      err.status = 404;
      throw err;
    }
    return eliminada;
  }
}

module.exports = PlaylistService;