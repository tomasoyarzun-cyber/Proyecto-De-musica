const Usuario = require('../modelos/Usuario');

const aUsuario = (doc) => doc && { id: doc.id, correo: doc.correo };

class UsuarioRepositorio{
  async agregar(usuario){
    const creado = await Usuario.create(usuario);
    return aUsuario(creado);
  }
  async buscarPorCorreo(correo){
    return Usuario.findOne({ correo });
  }
}

module.exports = UsuarioRepositorio;