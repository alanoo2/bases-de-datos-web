// importar el paquete de express
const express = require('express')
// puerto para escuchar las peticiones dle cliente

const port = 3000

// Crear la aplicacion del servidor web
const app = express()

// Todo manejo de rutas del servidor web

// Establecer los servicios de recepcion de peticiones del 
// cliente y de respuesta del servidor
// 'req' = 'Request' (peticion del cliente)
// GET ("Lectura") de la pagina de la pagina principal
// app.get('Ruta de la peticion', 'callback function' de respuesta a la peticion)
app.get("/", (req, res) => {

    // Respuesta del servidor en modo texto
    res.send('Hola Mundo')
})

/** Poner el funcinamiento el servidor web para que escuche 
 * peticiones del cliente (tipicamente, una pagina web) */
app.listen(port, (res) => {
    console.log(`Servidor escuchando peticiones en el puerto`)
    console.log(`${port}`)
    console.log('"Ctrl + C" para terminar')

})