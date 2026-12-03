const { CredencialesInvalidas } = require('../errores/errores');

const crearExigirToken = (auth) => (req, res, next) => {
  const [esquema, token] = (req.get('Authorization') || '').split(' ');

  if (esquema !== 'Bearer' || !token){
    return next(new CredencialesInvalidas('Falta el token'));
  }

  try{
    req.usuario = auth.verificar(token);
    return next();
  } catch (err) {
    return next(err);
  }
};

module.exports = crearExigirToken;