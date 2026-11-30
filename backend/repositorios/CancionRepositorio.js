const Cancion = require('../modelos/cancion');

class CancionRepositorio {
    async obtenerTodasLasCanciones() {
        return await Cancion.find().select('-__v');
    }
    async obtenerCancionPorId(id) {
        return await Cancion.findById(id).select('-__v');
    }
    async crearCancion(datos) {
        const nuevaCancion = new Cancion(datos);
        const cancionGuardada = await nuevaCancion.save();
        const objetoCancion = cancionGuardada.toObject();
        delete objetoCancion.__v;
        return objetoCancion;
    }
    async actualizar(id,datos) {
        return await Cancion.findByIdAndUpdate(id, datos, { new: true }).select('-__v')
    }
    async eliminar(id) {
        return await Cancion.findByIdAndDelete(id).select('-__v');
    }
}
    module.exports = CancionRepositorio;