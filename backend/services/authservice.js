const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { DatosInvalidos, CredencialesInvalidas } = require('../errores/errores');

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
  constructor(repo, secreto = process.env.JWT_SECRET, expira = process.env.JWT_EXPIRA || '1h'){
    if (!secreto){
      throw new Error('Falta la variable JWT_SECRET');
    }
    this.repo = repo;
    this.secreto = secreto;
    this.expira = expira;
  }
  async registrar({ correo, clave } = {}){
    validarRegistro(correo, clave);
    const hash = await bcrypt.hash(clave, COSTO);
    return this.repo.agregar({ correo: normalizar(correo), hash });
  }
  async login({ correo, clave } = {}){
    if (typeof correo !== 'string' || typeof clave !== 'string'){
      throw new CredencialesInvalidas('Correo o clave incorrectos');
    }

    const usuario = await this.repo.buscarPorCorreo(normalizar(correo));
    const coincide = usuario && (await bcrypt.compare(clave, usuario.hash));

    if (!coincide){
      throw new CredencialesInvalidas('Correo o clave incorrectos');
    }

    const token = jwt.sign({correo: usuario.correo }, this.secreto, {subject: usuario.id,expiresIn: this.expira,});
    return { token };
  }

  verificar(token){
    try{
      const { sub, correo } = jwt.verify(token, this.secreto, { algorithms: ['HS256'] });
      return { id: sub, correo };
    } catch (err){
      if (err.name === 'TokenExpiredError'){
        throw new CredencialesInvalidas('El token venció');
      }
      throw new CredencialesInvalidas('Token inválido');
    }
  }
}

module.exports = AuthService;