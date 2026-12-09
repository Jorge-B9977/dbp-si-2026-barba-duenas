const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Servidor funcionando. Prueba /mensaje y /datos');
});

app.get('/mensaje', (req, res) => {
  res.json({
    mensaje: 'Hola desde el servidor'
  });
});

app.get('/datos', (req, res) => {
  res.send('Nombre: Jorge Ricardo Barba Carrillo - Asignatura: Desarrollo Basado en Plataformas (DBP)');
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});