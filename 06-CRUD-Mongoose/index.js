// importar el pqeute de mongoose para trabajar con MongoDB desde Node.js
const mongoose = require('mongoose')
// Importar el modelo apra trabajr con dpcumentos de MongoDB
const BlogPost = require('./models/BlogPost')

// Arreglo de objetos con datos para construir los documentos MongoDB
const blogPosts = [
    {
        title: "Jackass",
        content: "Se anuncia frecuentemente al promocionar este programa, pero es en serio, se debe tener en cuenta ¡No trate de hacer esto en casa!. La vida es un reto doble en dónde se incrementa la intensidad de los desafíos para estos super héroes faltos de conciencia, en su exitosa serie sin cultura donde presen… ",
        author: "Robert Patinson",
    }, {
        title: "Endgame",
        content: "Los Vengadores idean un plan para traer de regreso a sus aliados vencidos para un enfrentamiento épico con Thanos.",
        author: "Mark Ruffalo",
    }, {
        title: "Spiderman No Way Home",
        content: "Tras descubrirse la identidad secreta de Peter Parker como Spider-Man, la vida del joven se vuelve una locura. Peter le pide ayuda al Doctor Strange para recuperar su vida, pero algo sale mal y provoca una fractura en el multiverso.",
        author: "Tobey Maguire",
    },
]

// Conectarse a la base de datos blogpostsdb de MongoDB (si no existe la base de datos,
// se crea primero y despues se conceta a ella)
mongoose.connect("mongodb://127.0.0.1:27017/blogpostsdb").then(() => {
    console.log("Conectado al servidor de MongoDB")
})
.catch(err => console.log(`Error de MongoDB -> ${err}`))

/* 
    Documento asincrona para crear un documento de MongoDB de un posteo de blog.
    El parametro 'post' es un objeto de JS a partir del cual se creara el 
    documento de MongoDB a traves del paquete de mongoose
    el formato {title: 'Titulo', content: 'Contenido', author: 'Author'}
*/

async function crearDocumento(post){
    try {
        // Crear el documento
        const nuevoPosteo = await BlogPost.create(post)
        // Verificar si no se creo el documento
        if(!nuevoPosteo){
            console.log('No fue posible crear el documento')
            process.exit(1)
        }
    } catch (e) {
        console.log(e)
        process.exit(1) // Terminar aplicacion con codigo de error
    }
} // Fin de crearDocumento

/**
 * Funcion para crear varios documentos a partir del arreglo dado
 */
async function crearDocumentos(arreglo){
    try{
        // Recorrer secuencialmente el arreglo para crear los documentos
        for (let posteo of arreglo){
            await crearDocumento(posteo) 
        }
        console.log('Documentos creados exitosamente')
        process.exit(0)
    } catch(e){
        console.log(e)
        process.exit(1)
    }
} // Fin de crearDocumentos

/**
 * Funcion para leer todos los documentos de la coleccion
 */
async function leerDocumentos(){
    try{
        // Leer todos los documentos sin la propiedad __v
        const posteos = await BlogPost.find({}, { __v: 0 })
        // Mostrar los documentos 
        console.log(posteos)
        process.exit(0)
    } catch (e){
        console.log(e)
        process.exit(1)
    }
}

/**
 * Funcion para recuperar un documento particular a partit de su ID
 */
async function leerDocumento(id){
        try{
        const posteo = await BlogPost.findById(id)
        // Verificar si no se recupero el documento
        if (!posteo){
            console.log('Posteo no encontroado')
            process.exit(1)
            // MoSTRAR el psoteo
            console.log(posteo)
        } 
        console.log(posteo)
        process.exit(0)
    } catch (e){
        console.log(e)
        process.exit(1)
    }
}

/**
 * Funcion para actualizar alguna o algunas de las propiedades del documento dado
 * 
 */
async function actualizarDatos(id, {title, content, author}){
    try{
        // Actualizar el documento
        const postAct = await BlogPost.findByIdAndUpdate(id, {title, content, author})
        // Verificar si no se encontro el documento
        if (!postAct){
            console.log('Posteo no encontroado')
            process.exit(1)
        } 
        console.log('Posteo actualizado exitosamente')
        process.exit(0)
    } catch (e){
        console.log(e)
        process.exit(1)
    }
}

async function eliminarDocumento(id){
    try{
        // Eliminar el documento
        const postElim = await BlogPost.findByIdAndDelete(id)
        // Verificar si no se encontro el documento
        if (!postElim){
            console.log('Posteo no encontroado')
            process.exit(1)
        } 
        console.log('Posteo eliminado exitosamente')
        process.exit(0)
    } catch (e){
        console.log(e)
        process.exit(1)
    }
}


/**
 * Llamadas a las funciones
 */
// crearDocumentos(blogPosts)
// sleerDocumentos()
const id = '6ac930c9c29f1f5f0a5b0b15'
// leerDocumento(id)
// actualizarDatos(id, {title: 'Nuevo titulo 2', author: 'Alan YO'})
// leerDocumento(id)
eliminarDocumento(id)