class FetchCancionRepository extends CancionRepository {
  constructor(baseUrl = 'http://localhost:3000/api/canciones') {
    super();
    this.baseUrl = baseUrl;
  }

  _normalizar(cancion) {
    if (!cancion || typeof cancion !== 'object') return cancion;
    return {
      ...cancion,
      id: cancion.id || cancion._id
    };
  }

  async _manejarRespuesta(res) {
    if (res.status === 204) return null;
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Error HTTP ${res.status}`);
    }
    return data;
  }

  async listar() {
    const res = await fetch(this.baseUrl);
    const data = await this._manejarRespuesta(res);
    return Array.isArray(data) ? data.map((item) => this._normalizar(item)) : [];
  }

  async crear(cancion) {
    const res = await fetch(this.baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cancion)
    });
    const data = await this._manejarRespuesta(res);
    return this._normalizar(data);
  }

  async editar(cancion) {
    const id = cancion.id || cancion._id;
    if (!id) {
      throw new Error('Falta el id de la canción para editar');
    }

    const { id: _idIgnorado, _id: _mongoIdIgnorado, ...datos } = cancion;
    const res = await fetch(`${this.baseUrl}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
    const data = await this._manejarRespuesta(res);
    return this._normalizar(data);
  }

  async eliminar(id) {
    const res = await fetch(`${this.baseUrl}/${id}`, {
      method: 'DELETE'
    });
    return this._manejarRespuesta(res);
  }
}