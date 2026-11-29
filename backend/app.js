const express = require('express');
const app = express();
const logger = require('./middleware/logger');
const notfound = require('./middleware/notfound');
const errorhandler = require('./middleware/errorhandler');

app.use(express.json());
app.use(logger);
app.get('/', (req, res) => {
  res.send('Hola Desde Node');
});

app.use(notfound);
app.use(errorhandler);

module.exports = app;