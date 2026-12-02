const express = require('express');
const logger = require('./middleware/logger');
const notfound = require('./middleware/notfound');
const errorhandler = require('./middleware/errorhandler');
const CancionRepositorio = require('./repositorios/cancionrepositorio');
const CancionServicio = require('./services/cancionservice');
const crearRouterCanciones = require('./api/cancion-api');
const PlaylistRepositorio = require('./repositorios/PlaylistRepositorio');
const PlaylistService = require('./services/playlistservice');
const crearPlaylistRouter = require('./api/playlist-api');


const app = express();
app.use(express.json());
app.use(logger);
const cancionRepositorio = new CancionRepositorio();
const playlistRepositorio = new PlaylistRepositorio();
const playlistService = new PlaylistService(playlistRepositorio);
const cancionServicio = new CancionServicio(cancionRepositorio);
app.use('/api/playlists', crearPlaylistRouter(playlistService));
app.use('/api/canciones', crearRouterCanciones(cancionServicio));

app.get('/', (req, res) => {
  res.send('Hola Desde Node');
});

app.use(notfound);
app.use(errorhandler);

module.exports = app;