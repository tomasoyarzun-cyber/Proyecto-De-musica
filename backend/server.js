const app = require('./app');
const PORT = 3000;
function iniciar() {
  if (!process.env.MONGODB_URI) {
    console.error('Falta la variable de entorno MONGODB_URI');
    process.exit(1);
  }
  if (!process.env.JWT_SECRET) {
    console.error('Falta la variable de entorno JWT_SECRET');
    process.exit(1);
  }
}
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});