const express = require('express')

const app = express()
const port = 4000
app.listen(port, () => {
    console.log(`Listening at port ${port}`)
})
let lastId = 3 // Contador incremental del id de los posteos

// Simulacion de base de datos 
const db = [
    {
        id: 1,
        title: "Jackass",
        content: "Se anuncia frecuentemente al promocionar este programa, pero es en serio, se debe tener en cuenta ¡No trate de hacer esto en casa!. La vida es un reto doble en dónde se incrementa la intensidad de los desafíos para estos super héroes faltos de conciencia, en su exitosa serie sin cultura donde presen… ",
        author: "Robert Patinson",
        postDate: new Date(),
        views: 0
    }, {
        id: 2,
        title: "Endgame",
        content: "Los Vengadores idean un plan para traer de regreso a sus aliados vencidos para un enfrentamiento épico con Thanos.",
        author: "Mark Ruffalo",
        postDate: new Date(),
        views: 0
    }, {
        id: 3,
        title: "Spiderman No Way Home",
        content: "Tras descubrirse la identidad secreta de Peter Parker como Spider-Man, la vida del joven se vuelve una locura. Peter le pide ayuda al Doctor Strange para recuperar su vida, pero algo sale mal y provoca una fractura en el multiverso.",
        author: "Tobey Maguire",
        postDate: new Date(),
        views: 0
    },
]

// Verificaciones de los posts
const verificaciones = (req, res) => {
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
}
/////////////////////////////////////////

//////////////////////////////////////////////////////
// Implementar las rutas usando la arquitectura REST

/** Configurar el servidor para recibir datos en formato
 * x-www-format-urlencoded o en formato JSON  */
app.use(express.json())
app.use(express.urlencoded({ extended: true}))

// GET para 
app.get(`/blogposts`, (req, res) => {
    res.json(db)        // Regresar informacion en formato JSON
})

// busca uno especifico
app.get(`/blogposts/:id`, (req, res) => {
    console.log(req.params)
    const idNum = parseInt(req.params.id) // convertirmos a valor numerico
    const post = db.find(p => p.id === idNum)

    // verificar si no existe
    if(!post)
        res.status(404).json({message: "404. No encontrado"})

    post.views++

    res.json(post)    
})

// post praa subir nuevo registro (posteo) al servidor
app.post("/blogposts", (req, res) => {
   
    verificaciones(req, res) // funcion mia para optimizar codigo

    /** Verificar si falta algun dato o si alguno de los datos es la cadena vacia */
    if (!title || !content || !author)
        return res.status(400).json( {message : "Datos incompletos"} )

    // Crear el objeto del nuevo posteo
        const newPost = {
            id: ++lastId,
            title, // title: title (nombrePropiedad: valorPropiedad)
            content,
            author,
            postDate: new Date(),
            views: 0
        }

        // Agregar el nuevo objeto al arreglo
        db.push(newPost)

    res.status(201).json({ newPost })
})  // POST


/** PATCH para actualizar  */
app.patch("/blogposts/:id", (req, res) => {
    const idNum = parseInt(req.params.id)

    // Buscar el indice en el arreglo 
    const idxArr = db.findIndex(p => p.id === idNum)

    // Verificar si no encontro el registro
    if (idxArr === -1)
        return res.status(404).json({message: 'Posteo no encontrado'})

    verificaciones(req, res) // Funcion mia para optimizar codigo

    // Verificamos que haya contenido
    if (!title && !content && !author)
        return res.status(400).json( {message : "Datos incompletos"} )

    // Actualizar la o las propiedades de registro
    if (title) db[idxArr].title = title
    if (content) db[idxArr].content = content
    if (author) db[idxArr].author = author

    // Regresar el posteo actualizado
    res.json( db[idxArr] )
}) // Patch

// DELETE para eliminar un posteo
app.delete("/blogposts/:id", (req, res) => {
    const idNum = parseInt(req.params.id)

    // Buscar el indice en el arreglo 
    const idxArr = db.findIndex(p => p.id === idNum)

    // Verificar si no encontro el registro
    if (idxArr === -1)
        return res.status(404).json({message: 'Posteo no encontrado'})

    // Eliminar el elemento del arreglo y recibir el arreglo
    // con el elemento eliminado
    const deletedPost = db.splice(idxArr, 1)

    // Regresar el elemento eliminado
    res.json(deletedPost)
}) // DELETE

// pagina principal
app.get("/", (req, res) => {
    res.json({message: "Pagina principal de peliculas"})
})

// Manejardor de recursos no encontrados
app.use((req, res) => {
    res.status(404).json({message: "404. No encontrado"})
})

app.use((err, req, res) => {
    res.status(500).json({message: "Error de servidor"})
})