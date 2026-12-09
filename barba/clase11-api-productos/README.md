# DBP 2026 – Prácticas de Node.js y Express

- **Asignatura:** Desarrollo Basado en Plataformas
- **Docente:** Ing. Tatiana Zambrano, Ph.D.
- **Institución:** Universidad Técnica de Manabí – Facultad de Ciencias Informáticas
- **Paralelo:** B
- **Periodo:** Septiembre 2026 – Enero 2027

## Integrantes

| Integrante | Usuario de GitHub |
|---|---|
| Jorge Ricardo Barba Carrillo | [Jorge-B9977](https://github.com/Jorge-B9977) |
| [Samir Dueñas Vera] | [Samir2007365](https://github.com/Samir2007365) |

## Proyectos

| Carpeta | Descripción |
|---|---|
| `barba/clase10-mi-primer-backend` | Primer servidor con Node.js y Express (clase 10). Responde peticiones GET en formato JSON e incluye una segunda ruta (`/datos`) con los nombres del autor y de la asignatura. |
| `barba/clase11-api-productos` | API REST de productos (clase 11) con las operaciones CRUD (GET, POST, PUT, DELETE) sobre un arreglo en memoria, y una página web que la consume con `fetch`. |
| `duenas/clase10-mi-primer-backend` | [Servidor con Node.js realizado y probado en la clase 10. Responde peticiones GET, en Formato JSON e incluye su respectiva ruta de datos con los nombres propios y correctos de la asignatura] |
| `duenas/clase11-api-productos` | Api rest prodcuto realizado del proyecto de la clase #11 con operaciones CRUD, sobre un arreglo en memoria, posee, ademas, los datos propios consisos de la asignatura |

## Cómo ejecutar los proyectos de Node.js

Requisitos: tener instalado [Node.js](https://nodejs.org) y [Git](https://git-scm.com).

1. Clonar el repositorio:
   ```
   git clone https://github.com/Jorge-B9977/dbp-si-2026-barba-duenas.git
   ```
2. Entrar a la carpeta del proyecto que se desea ejecutar, por ejemplo:
   ```
   cd dbp-si-2026-barba-duenas/barba/clase11-api-productos
   ```
3. Instalar las dependencias:
   ```
   npm install
   ```
4. Iniciar el servidor:
   ```
   node server.js
   ```
5. Abrir en el navegador `http://localhost:3000`.

La carpeta `node_modules` no está incluida en el repositorio: se genera con `npm install`.