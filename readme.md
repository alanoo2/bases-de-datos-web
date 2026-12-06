# Bases de datos web (prácticas)

Repositorio con las prácticas de la materia "Bases de datos web": Node.js, Express, MongoDB (Mongoose) y EJS.

## Guía de inicio
1. Copia `.env.example` a `.env` en las carpetas que lo requieran.
2. Instala dependencias dentro de cada proyecto:
   ```bash
   npm install
   ```
3. Inicia el servidor:
   ```bash
   npm run dev
   ```

## Proyecto destacado
**[/ProyectoFinal](./ProyectoFinal)**: aplicación web tipo blog de videojuegos. Los usuarios registrados pueden agregar videojuegos, que se listan en la página principal y se consultan completos por su id.

**Stack:** Node.js, Express, MongoDB (Mongoose), EJS, JWT, bcrypt

![Página principal](./screenshots/main.jpg)

- Estructura inicial generada con `express-generator`; controladores, middlewares, modelos y rutas desarrollados por mí.
- Interfaz con Bootstrap (plantilla base) y vistas dinámicas con EJS.
- Servidor con Express, organizado en controladores, middlewares y routers.
- Persistencia en MongoDB con Mongoose: modelos `VideoGamesDB` y `User`.
- Registro e inicio de sesión con contraseñas encriptadas (bcrypt) y autenticación con JWT en cookies.
- Middleware global `isLoggedIn` que verifica si hay un JWT válido y, de ser así, activa en las vistas EJS las opciones para usuarios con sesión iniciada.
- Middleware `protect` que bloquea rutas privadas: si no has iniciado sesión, redirige a la página principal.

## Prácticas
1. **Fundamentos de JavaScript**: repaso de programación con JavaScript.
2. **Estructuras de datos, métodos, funciones y objetos**: arrays, maps, funciones (function, arrow, callback) y estructura de objetos.
3. **Express**: primer servidor con peticiones GET.
4. **Renderizar HTML con Express**: un endpoint por cada documento HTML.
5. **REST**: API REST con GET, POST, PATCH y DELETE.
6. y 7. **Mongoose**: conexión de la aplicación a MongoDB.
8. **EJS**: motor de plantillas para generar HTML dinámico.
9. **EJS en práctica**: blog con posts dinámicos conectados a la base de datos.