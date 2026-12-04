class CancionNoEncontrada extends Error{
  constructor(id){
    super(`No existe la canción ${id}`);
    this.name = 'CancionNoEncontrada';
    this.status = 404;
  }
}

class PlaylistNoEncontrada extends Error{
  constructor(id){
    super(`No existe la playlist ${id}`);
    this.name = 'PlaylistNoEncontrada';
    this.status = 404;
  }
}

class DatosInvalidos extends Error{
  constructor(mensaje){
    super(mensaje);
    this.name = 'DatosInvalidos';
    this.status = 400;
  }
}

class RegistroDuplicado extends Error{
  constructor(mensaje){
    super(mensaje);
    this.name = 'RegistroDuplicado';
    this.status = 409;
  }
}

class CredencialesInvalidas extends Error{
  constructor(mensaje = 'Credenciales inválidas') {
    super(mensaje);
    this.name = 'CredencialesInvalidas';
    this.status = 401;
  }
}

class AccesoDenegado extends Error{
  constructor(mensaje = 'No tienes permiso para acceder a este recurso') {
    super(mensaje);
    this.name = 'AccesoDenegado';
    this.status = 403;
  }
}

module.exports = {
  CancionNoEncontrada,
  PlaylistNoEncontrada,
  DatosInvalidos,
  RegistroDuplicado,
  CredencialesInvalidas,
  AccesoDenegado,
};