const express = require('express');

function crearRouterPlaylists(playlistServicio){
  const router = express.Router();

  router.get('/', async (req, res, next) => {
    try{
      const playlists = await playlistServicio.listar(req.usuario.id);
      res.status(200).json(playlists);
    } catch (err){
      next(err);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try{
      const playlist = await playlistServicio.obtenerPorId(req.params.id, req.usuario.id);
      res.status(200).json(playlist);
    } catch (err){
      next(err);
    }
  });

  router.post('/', async (req, res, next) => {
    try{
      const creada = await playlistServicio.crear(req.body, req.usuario.id);
      res
        .status(201)
        .location(`/api/playlists/${creada.id}`)
        .json(creada);
    } catch (err){
      next(err);
    }
  });

  router.put('/:id', async (req, res, next) => {
    try{
      const actualizada = await playlistServicio.reemplazar(req.params.id, req.body, req.usuario.id);
      res.status(200).json(actualizada);
    } catch (err){
      next(err);
    }
  });

  router.patch('/:id', async (req, res, next) => {
    try{
      const actualizada = await playlistServicio.actualizarParcial(req.params.id, req.body, req.usuario.id);
      res.status(200).json(actualizada);
    } catch (err){
      next(err);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try{
      await playlistServicio.eliminar(req.params.id, req.usuario.id);
      res.status(204).send();
    } catch (err){
      next(err);
    }
  });

  return router;
}

module.exports = crearRouterPlaylists;