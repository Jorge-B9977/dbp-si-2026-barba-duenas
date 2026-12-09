const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');

// GET: obtiene y muestra los productos con botón Eliminar
async function cargarProductos() {
  const respuesta = await fetch('/productos');
  const productos = await respuesta.json();
  lista.innerHTML = '';

  productos.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.id} - ${p.nombre} (${p.categoria}): $${p.precio} `;

    // Mejora 4: Botón Eliminar junto a cada producto
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.style.marginLeft = '8px';
    
    btnEliminar.addEventListener('click', async () => {
      await fetch(`/productos/${p.id}`, {
        method: 'DELETE'
      });
      cargarProductos(); // Refresca la lista tras eliminar
    });

    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });
}

// POST: envía el formulario a la API incluyendo la categoría
formulario.addEventListener('submit', async (e) => {
  e.preventDefault();
  await fetch('/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre: document.getElementById('nombre').value,
      precio: document.getElementById('precio').value,
      categoria: document.getElementById('categoria').value
    })
  });
  formulario.reset();
  cargarProductos();
});

cargarProductos();