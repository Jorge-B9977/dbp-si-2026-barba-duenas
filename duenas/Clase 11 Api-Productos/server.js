const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// Mejora 1: Agregamos el campo "categoria" a los productos iniciales
let productos = [
  { id: 1, nombre: 'Laptop', precio: 850, categoria: 'Computadoras' },
  { id: 2, nombre: 'Mouse', precio: 15, categoria: 'Accesorios' },
  { id: 3, nombre: 'Teclado', precio: 25, categoria: 'Accesorios' }
];
let siguienteId = 4;

// Listar todos los productos
app.get('/productos', (req, res) => {
  res.json(productos);
});

// Mejora 3: Buscar productos por nombre usando req.query (ej. /buscar?nombre=mouse)
// IMPORTANTE: Debe ir antes de /productos/:id
app.get('/buscar', (req, res) => {
  const { nombre } = req.query;
  if (!nombre) {
    return res.status(400).json({ error: 'Debe enviar el parámetro nombre en la consulta' });
  }
  const resultados = productos.filter(p =>
    p.nombre.toLowerCase().includes(nombre.toLowerCase())
  );
  res.json(resultados);
});

// Obtener un producto por su id
app.get('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const producto = productos.find(p => p.id === id);
  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.json(producto);
});

// Crear un producto nuevo (con Mejora 1: categoria y Mejora 2: validación de precio)
app.post('/productos', (req, res) => {
  const { nombre, precio, categoria } = req.body;
  
  if (!nombre || precio === undefined) {
    return res.status(400).json({ error: 'Nombre y precio son obligatorios' });
  }

  // Mejora 2: Validar que el precio sea un número y no sea negativo
  const precioNum = Number(precio);
  if (isNaN(precioNum) || precioNum < 0 || String(precio).trim() === '') {
    return res.status(400).json({ error: 'El precio debe ser un número mayor o igual a 0' });
  }

  const nuevo = {
    id: siguienteId++,
    nombre,
    precio: precioNum,
    categoria: categoria || 'General' // Si no se envía categoría, asigna 'General'
  };
  productos.push(nuevo);
  res.status(201).json(nuevo);
});

// Actualizar un producto (con Mejora 1: categoria y Mejora 2: validación de precio)
app.put('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const producto = productos.find(p => p.id === id);
  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  const { nombre, precio, categoria } = req.body;

  // Mejora 2: Validar precio si fue enviado en la petición
  if (precio !== undefined) {
    const precioNum = Number(precio);
    if (isNaN(precioNum) || precioNum < 0 || String(precio).trim() === '') {
      return res.status(400).json({ error: 'El precio debe ser un número mayor o igual a 0' });
    }
    producto.precio = precioNum;
  }

  if (nombre !== undefined) producto.nombre = nombre;
  if (categoria !== undefined) producto.categoria = categoria;

  res.json(producto);
});

// Eliminar un producto
app.delete('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const existe = productos.some(p => p.id === id);
  if (!existe) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  productos = productos.filter(p => p.id !== id);
  res.json({ mensaje: 'Producto eliminado' });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});