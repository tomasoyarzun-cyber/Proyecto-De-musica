const express = require('express');

function crearPlaylistRouter(playlistService) {
  const router = express.Router();

  router.get('/', async (req, res, next) => {
    try {
      res.status(200).json(items);
    } catch (err) {
      next(err);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      res.status(200).json(item);
    } catch (err) {
      next(err);
    }
  });

  router.post('/', async (req, res, next) => {
    try {
      const creada = await playlistService.crear(req.body, req.usuario.id);
      res.status(201).location(`${req.baseUrl}/${creada.id}`).json(creada);
      }
    } catch (err) {
      next(err);
    }
  });

  router.put('/:id', async (req, res, next) => {
    try {
      res.status(200).json(await playlistService.actualizar(req.params.id, req.body, req.usuario.id, false));
    } catch (err) {
      next(err);
    }
  });

  router.patch('/:id', async (req, res, next) => {
    try {
      res.status(200).json(await playlistService.actualizar(req.params.id, req.body, req.usuario.id, true));
    } catch (err) {
      next(err);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      await playlistService.eliminar(req.params.id, req.usuario.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = crearPlaylistRouter;