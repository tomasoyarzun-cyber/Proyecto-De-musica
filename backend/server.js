require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');
const PORT = process.env.PORT || 3000;
async function iniciar() {
  if (!process.env.MONGODB_URI) {
    console.error('Falta la variable de entorno MONGODB_URI');
    process.exit(1);
  }
  if (!process.env.JWT_SECRET) {
    console.error('Falta la variable de entorno JWT_SECRET');
    process.exit(1);
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Conectado a MongoDB Atlas');

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Error conectando a MongoDB:', err.message);
    process.exit(1);
  }
}
iniciar();