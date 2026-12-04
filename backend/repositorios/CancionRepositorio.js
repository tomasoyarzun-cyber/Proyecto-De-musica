const Cancion = require('../modelos/Cancion');

const formatear = (doc) => {
  if (!doc) return null;
  const { _id, __v, ...resto } = doc;
  return { id: _id.toString(), ...resto };
};

class CancionRepositorio {
  async obtenerTodasLasCanciones() {
    const docs = await Cancion.find().lean();
    return docs.map(formatear);
  }
  async obtenerCancionPorId(id) {
    return formatear(await Cancion.findById(id).lean());
  }
  async crearCancion(datos) {
    const doc = await Cancion.create(datos);
    return formatear(doc.toObject());
  }
  async actualizar(id, datos) {
    return formatear(
      await Cancion.findByIdAndUpdate(id, datos, { new: true, runValidators: true }).lean()
    );
  }
  async eliminar(id) {
    return formatear(await Cancion.findByIdAndDelete(id).lean());
  }
}

module.exports = CancionRepositorio;