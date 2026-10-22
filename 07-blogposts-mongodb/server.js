const express = require('express')
const mongoose = require('mongoose')

const BlogPost = require('./models/BlogPost')
const app = express()

const PORT = 4000

mongoose.connect('mongodb://localhost:27017/blogpostsdb').then(() => {
    console.log('Conectado a la base de datos')
}).catch(e => console.log('Error -> ', e))


// Configurar servidor para recibir JSON y urlexpress
app.use(express.json())
app.use(express.urlencoded({ extended: true}))

// Iniiciar servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en puerto ${PORT}`)
})


/**
 * MANEJO DE RUTAS  
 */

// get
app.get('/', (req, res, next) => {
    res.json({status: 'success',
              data: {message: 'API de posteos de blog\n' +
                    '/blogposts - Regresa todos los posteos\n' +
                    '/blogposts/id - Regresa el posteo con el id dado'
                    }
    })
})

// GET PARA TODOOOOOOO
app.get('/blogposts', async (req, res, next) => {
    try {
        const data = await BlogPost.find({}, { __v: 0}) 
        res.status(202)
        res.json(data)
    } catch (e){
        console.log(e)
        res.status(500)
        res.json({
            status: 'error',
            message: 'Error al cargar la base de datos'
        })
    }    
})

// GET PARA UNO EN ESPECIFICO
app.get('/blogposts/:id', async (req, res, next) => {
    try{
        const id = req.params.id

        const data = await BlogPost.findById(id)
        if (!data)
            return res.status(404).json({message: 'NOT FOUND. 404'})

        data.views++ // sumar 1 a las vistas
        await BlogPost.findByIdAndUpdate(id, {$inc: {views: 1} })

        res.json(data).status(500)
    } catch (e) {
        console.log(e)
        res.status(500)
        res.json({
            status: 'error',
            message: 'Error al cargar la base de datos'
        })
    }
})

// POST 
app.post(('/blogposts'), async (req, res) => {
    
    try {
        // verificar si el cuerpo no tiene informacion
        if (!req.body)
            return res.status(400).json( {message : "Datos incompletos"} )

        /** Recibir la informacion del nuevo posteo contenido en el
         * cuerpo de la peticion del cliente por "desestructuracion" */
        let { title, content, author } = req.body

        /** Quitar posibles espacios en blanco antes y depues de las cadenas */
        if(title) title = title.trim()
        if(content) content = content.trim()
        if(author) author = author.trim()
        
        console.log({ title, content, author })

        /** Verificar si falta algun dato o si alguno de los datos es la cadena vacia */
        if (!title || !content || !author)
            return res.status(400).json( {message : "Datos incompletos"} )

        // Crear el objeto del nuevo posteo
        const newPost = {
            title, // title: title (nombrePropiedad: valorPropiedad)
            content,
            author,
            views: 0
        }

        // Agregar a la base de datos
        const addPost = await BlogPost.create(newPost)

        if(!addPost)
            return res.status(500).json({message: 'Error al agregar'})

        res.status(201).json({
            message: 'Posteo anadido correctamente',
            post: {newPost}
        })
    } catch (e) {
        console.log(e)
        res.status(500)
        res.json({
            status: 'error',
            message: 'Error al agregar posteo'
        })
    }
}) // Fin post

// PATCH
app.patch('/blogposts/:id', async (req, res) => {

    try {
        const id = req.params.id

         // Verificar si no encontro el registro
        if (!id)
            return res.status(404).json({message: 'ID no encontrada'})

        // verificar si el cuerpo no tiene informacion
        if (!req.body)
            return res.status(400).json( {message : "Datos incompletos"} )

        /** Recibir la informacion del nuevo posteo contenido en el
         * cuerpo de la peticion del cliente por "desestructuracion" */
        let { title, content, author } = req.body

        /** Quitar posibles espacios en blanco antes y depues de las cadenas */
        if(title) title = title.trim()
        if(content) content = content.trim()
        if(author) author = author.trim()

        // Verificamos que haya contenido
        if (!title && !content && !author)
            return res.status(400).json( {message : "Datos incompletos"} )

        // Actualizar el documento cn el id dado
        const postToUpdate = await BlogPost.findByIdAndUpdate(id, {title, content, author})

        if (!postToUpdate)
            return res.status(404).json({message: "Not found. 404"})

        res.status(201).json({
            message: 'Posteo actualizado correctamente',
            posteo: {postToUpdate}
        })

    } catch (e) {
        console.log(e)
        res.status(500)
        res.json({
            status: 'error',
            message: 'Error al ACTUALIZAR posteo'
        })
    }
}) // FIN DE PATCH

// DELETEEEEEEEEEEEEEEEEE

app.delete(('/blogposts/:id'), async (req, res) => {
    try {
        const id = req.params.id

        if (!id)
            return res.status(404).json({message: 'ID no encontrada'})

        // Eliminar el documento
        const postToDelete = await BlogPost.findByIdAndDelete(id)
        if (!postToDelete)
            return res.status(404).json({message: 'No se encontro ese posteo'})

        res.status(202).json({
            message: 'Posteo eliminado correctamente',
            posteoEliminado: {postToDelete}
        })
    } catch (e){
        console.log(e)
        res.status(500)
        res.json({
            status: 'error',
            message: 'Error al ELIMINAR posteo'
        })
    }
})


///////////////////////////////////////////////////
// CONTROLADORES DE RECURSOS NO ENCOTNRADOS
app.use((req, res) => {
    res.status(404)
    res.json({
        status: 'FAIL',
        message: 'Not found'
    })
})

// Manejador de errores
app.use((e, req, res, next) => {

})

