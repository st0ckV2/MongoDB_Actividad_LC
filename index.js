// Importaciones de módulos
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Configuración de la aplicación
const app = express();
app.use(cors());
app.use(express.json());

// Métodos a utilizar
// get - obtener datos
// post - enviar datos
// put - actualizar datos
// delete - eliminar datos

// Ruta por defecto
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente');
});

// Importar rutas de usuario
const userRoute = require('./routes/user.route');

// Usar rutas de usuario
app.use('/api/users', userRoute);

// Conexión a la base de datos y arranque del servidor
mongoose.connect('mongodb://')
  .then(() => {
    console.log('Conexión a la base de datos exitosa');
    app.listen(3000, () => {
      console.log('Servidor escuchando en el puerto 3000');
    });
  })
  .catch((err) => {
    console.error('Error al conectar a la base de datos:', err);
  });