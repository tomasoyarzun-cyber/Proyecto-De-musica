const express = require('express');

function crearPlaylistRouter(playlistService) {
  const router = express.Router();

  router.get('/', async (req, res, next) => {
    try {
      const usuarioId = req.usuario ? req.usuario.id : null;
      const items = await playlistService.listar(usuarioId);
      res.status(200).json(items);
    } catch (err) {
      next(err);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const item = await playlistService.obtenerPorId(req.params.id);
      res.status(200).json(item);
    } catch (err) {
      next(err);
    }
  });

  router.post('/', async (req, res, next) => {
    try {
      const creada = await playlistService.crear(req.body);
      if (creada && creada.id) {
        res.set('Location', `${req.baseUrl}/${creada.id}`);
      }
      res.status(201).json(creada);
    } catch (err) {
      next(err);
    }
  });

  router.put('/:id', async (req, res, next) => {
    try {
      const actualizada = await playlistService.actualizar(req.params.id, req.body, false);
      res.status(200).json(actualizada);
    } catch (err) {
      next(err);
    }
  });

  router.patch('/:id', async (req, res, next) => {
    try {
      const actualizada = await playlistService.actualizar(req.params.id, req.body, true);
      res.status(200).json(actualizada);
    } catch (err) {
      next(err);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      await playlistService.eliminar(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = crearPlaylistRouter;