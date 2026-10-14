const mongoose = require("mongoose")
const Videogames = require("./models/Videogames")

// DATA A INSERTAR
const db = [
    { 
        name: "The Legend of Zelda: Ocarina of Time",
        genre: ["Action", "Adventure"],
        company: "Nintendo"
    },
    {
        name: "Super Mario 64",
        genre: ["Platformer"],
        company: "Nintendo"
    }
] ////////////////////////////

// Coneccion a DATABASE

mongoose.connect("mongodb://localhost:27017/videogames").then(() => {
    console.log("Conectado a la base de datos")
}).catch((e) => {
    console.log("Error al conectarse a la base de datos ", e)
})


/**
 * CRUD 
 */
async function crearDocumento(post) {
    try {
        const nuevoPost = await Videogames.create(post)
        if(!nuevoPost){
            console.log("Error al crear documento")
            process.exit(1)
        }
    } catch (e) {
        console.log(e)
        process.exit(1)
    }
} // Fin crearDocumento

async function crearDocumentos(post) {
    try {
        for (let posts of post){
            await crearDocumento(posts)
        }
        console.log("Documentos creados correctamente")
        process.exit(0)
    } catch (e) {
        console.log(e)
        process.exit(1)
    }
} // Fin crearDocumentos


async function leerDocumentos() {
    try{
        const posteos = await Videogames.find({}, { __v: 0 })
        if (!posteos){
            console.log('Posteos no encontroados')
            process.exit(1)
        } 
        console.log(posteos)
        process.exit(0)
    } catch (e){
        console.log(e)
        process.exit(1)
    }
} // Fin leeDocumentos

async function leerDocumento(id) {
    try{
        const posteo = await Videogames.findById(id)
        if (!posteo){
            console.log('Posteo no encontroado')
            process.exit(1)
        } 
        console.log(posteo)
        process.exit(0)
    } catch (e){
        console.log(e)
        process.exit(1)
    }
} // Fin leeDocumento

async function editarDocumentos(id, {name, genre, company}) {    
    try {
        const postAct = await Videogames.findByIdAndUpdate(id, {name, genre, company})   
        if (!postAct){
            console.log('Posteo no encontroado')
            process.exit(1)
        }
        console.log("Posteo actualizado correctamente")
        process.exit(0)
    } catch (e) {
        console.log(e)
        process.exit(1)
    } 
} // Fin editarDocumentos

async function eliminarDocumentos(id) {
    try {
        const postElim = await Videogames.findByIdAndDelete(id)
        if (!postElim){
            console.log('Posteo no encontrado')
            process.exit(1)
        }
        console.log("Posteo eliminado correctamente")
        process.exit(0)
    } catch (e) {
        console.log(e)
        process.exit(1)
    }
} // fin de eliminarDocumentos


///////////////////////////////////
// PRUEBAS -> LLAMADAS A FUNCIONES 
// DESCOMENTAR LA FUNCION QUE SE QUIERA PROBAR <-----
///////////////////////////////////

// Crear ( C )
// crearDocumentos(db) 

// Leer todos los documentos ( R )
// leerDocumentos()

const id = "6acfbd0949a40888a2ae33ac" // id de prueba -> CAMBIAR POR UNO NUEVO AL GENERAR Y LEER DOCUMENTOS
// Leer un documento en especifico
// leerDocumento(id) 

// Actualizar ( U )
// editarDocumentos(id, {name: "Roblox", genre: ["Sandbox", "MMO"], company: "Roblox Corporation"})
// leerDocumento(id)

// Eliminar ( D )
// eliminarDocumentos(id) 
// leerDocumento(id)