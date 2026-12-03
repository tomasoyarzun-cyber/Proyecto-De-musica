const express = require('express');
const logger = require('./middleware/logger');
const notfound = require('./middleware/notfound');
const errorhandler = require('./middleware/errorhandler');
const crearExigirToken = require('./middleware/auth.middleware');
const CancionRepositorio = require('./repositorios/CancionRepositorio');
const CancionService = require('./services/cancionservice');
const crearRouterCanciones = require('./api/cancion-api');
const PlaylistRepositorio = require('./repositorios/PlaylistRepositorio');
const PlaylistService = require('./services/playlistservice');
const crearPlaylistRouter = require('./api/playlist-api');
const UsuarioRepositorio = require('./repositorios/UsuarioRepositorio');
const AuthService = require('./services/authservice');
const crearAuthRouter = require('./api/auth-api');


const app = express();
app.use(express.json());
app.use(logger);

const cancionRepositorio = new CancionRepositorio();
const playlistRepositorio = new PlaylistRepositorio();
const usuarioRepositorio = new UsuarioRepositorio();

const playlistservice = new PlaylistService(playlistRepositorio);
const cancionservice = new CancionService(cancionRepositorio);
const authservice = new AuthService(usuarioRepositorio);

const exigirToken = crearExigirToken(authservice);

app.use('/api/playlists', exigirToken, crearPlaylistRouter(playlistservice));
app.use('/api/canciones', exigirToken, crearRouterCanciones(cancionservice));
app.use('/api/auth', crearAuthRouter(authservice));

app.get('/', (req, res) => {
  res.send('Hola Desde Node');
});

app.use(notfound);
app.use(errorhandler);

module.exports = app;