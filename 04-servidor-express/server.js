const express = require('express')
const path = require('path')

// Crear aplicacion del servidor web
const app = express()
const port = 3000 // Puerto para las peticiones
// Especificar la ruta de la c arpeta 'public' con contenido
// estatico (archivos que no cambian)
app.use(express.static(path.resolve(__dirname, 'public')))

// Manejo de rutas
app.get('/', (req, res) => {
    // Enviar el archivo index.html al cliente especificando 
    // la ruta completa dle archivo con el servidor 
    // __dirname es la ruta en el servidor de la carpeta del proyecto
    // El metodo resolve() construye una ruta a aprtir de sus componentes
    res.sendFile(path.resolve(__dirname, 'public', 'index.html') )
})

// Get para ruta /about
app.get("/about", (req, res) => {
    res.sendFile(path.resolve(__dirname, "public", "about.html"))
})

// Get para ruta /about
app.get("/contact", (req, res) => {

    res.sendFile(path.resolve(__dirname, "public", "contact.html"))
})

// Manejador para rutas que no coinciden con ninguna de las 
// anteriores (poner despues del manejo de las rutas pariculares)
app.use((req, res) => {
    // Cambiar el codigo de la respuesta a estatus "no encontrado"
    res.status(404)
    res.sendFile(path.resolve(__dirname, 'public', 'notfound.html') )
})

// Manejador de errores dle servidor, donde el primer
// argumneto de la "callback function" debe de ser un objeto de error
app.use((err, req, res) => {
    res.status(500)
    res.sendFile(path.resolve(__dirname, 'public', 'error.html') )
})



// Escuchar peticiones
app.listen(port, () => {
    console.log(`Servidor escuchando puerto ${port}`)
})


