require('dotenv').config();
const mongoose = require('mongoose');
const Cancion = require('../modelos/Cancion');

const canciones = [
  { titulo: "Let's Groove", artista: 'Earth, Wind & Fire', genero: 'Funk/post-disco/pop/synth-funk', anio: 1981, src: 'cancion/1.mp3' },
  { titulo: 'Sonic Mania: Studiopolis ACT 1', artista: 'Tee Lopes', genero: 'Synth Funk', anio: 2017, src: 'cancion/2.mp3' },
  { titulo: 'Teknopathetic', artista: 'Hideki Naganuma', genero: 'Synth Funk', anio: 2001, src: 'cancion/3.mp3' }
];

async function cargar() {
  if (!process.env.MONGODB_URI) {
    console.error('Falta la variable de entorno MONGODB_URI');
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGODB_URI);
  if ((await Cancion.countDocuments()) > 0) {
    console.log('Ya hay canciones cargadas; no se agrega nada');
  } else {
    await Cancion.insertMany(canciones);
    console.log(`Se cargaron ${canciones.length} canciones`);
  }
  await mongoose.disconnect();
}

cargar().catch((err) => {
  console.error('Error al cargar el catálogo:', err.message);
  process.exit(1);
});