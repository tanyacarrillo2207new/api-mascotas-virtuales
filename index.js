const express = require('express');
const mongoose = require('mongoose');
const PetRoutes = require('./routes/petRoutes'); // 1. Importar las rutas de mascotas

const app = express();
const PORT = 3000;

// Middleware para trabajar con JSON
app.use(express.json());

// Conexión a MongoDB Local 
mongoose.connect('mongodb://127.0.0.1:27017/mascotasdb')
.then(() => console.log('Conectado a MongoDB...'))
 .catch(err => console.error('Error al conectar a MongoDB:', err));

// 2. Usar las rutas de mascotas (todas empezarán con /pets)
app.use('/pets', PetRoutes);

//Ruta inicial (GET  /)
app.get('/', (req, res) => {
  res.json({ message: '¡Bienvenido a la API de Mascotas!',
   });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});