const bcrypt = require('bcryptjs');
const { DatosInvalidos } = require('../errores/errores');

const COSTO = 10;
const normalizar = (correo) => correo.trim().toLowerCase();

function validarRegistro(correo, clave){
  if (typeof correo !== 'string' || !/^\S+@\S+\.\S+$/.test(correo.trim())){
    throw new DatosInvalidos('El correo no es válido');
  }
  if (typeof clave !== 'string' || clave.length < 8){
    throw new DatosInvalidos('La clave debe tener al menos 8 caracteres');
  }
}
class AuthService{
  constructor(repo){
    this.repo = repo;
  }
  async registrar({ correo, clave } = {}){
    validarRegistro(correo, clave);
    const hash = await bcrypt.hash(clave, COSTO);
    return this.repo.agregar({ correo: normalizar(correo), hash });
  }
}

module.exports = AuthService;