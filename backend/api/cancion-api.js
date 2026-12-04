const express = require('express');

function crearRouterCanciones(cancionServicio) {
  const router = express.Router();

  router.get('/', async (req, res, next) => {
    try {
      const canciones = await cancionServicio.listar();
      res.status(200).json(canciones);
    } catch (err) {
      next(err);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const cancion = await cancionServicio.obtenerPorId(req.params.id);
      res.status(200).json(cancion);
    } catch (err) {
      next(err);
    }
  });

  router.post('/', async (req, res, next) => {
    try {
      const creada = await cancionServicio.crear(req.body);
      res
        .status(201)
        .location(`/api/canciones/${creada._id || creada.id}`)
        .json(creada);
    } catch (err) {
      next(err);
    }
  });

  router.put('/:id', async (req, res, next) => {
    try {
      const actualizada = await cancionServicio.actualizar(req.params.id, req.body);
      res.status(200).json(actualizada);
    } catch (err) {
      next(err);
    }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      await cancionServicio.eliminar(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  });
  router.patch('/:id', async (req, res, next) => {
    try {
      const actualizada = await cancionServicio.actualizar(req.params.id, req.body);
      res.status(200).json(actualizada);
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = crearRouterCanciones;