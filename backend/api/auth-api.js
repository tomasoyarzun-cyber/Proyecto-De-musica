const express = require('express');

function crearAuthRouter(auth){
  const router = express.Router();

  router.post('/registro', async (req, res, next) => {
    try{
      res.status(201).json(await auth.registrar(req.body));
    } catch (err){
      next(err);
    }
  });

  return router;
}

module.exports = crearAuthRouter;