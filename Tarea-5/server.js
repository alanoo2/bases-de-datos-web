const express = require('express')
const mongoose =  require('mongoose')
const VideoGamesDB = require('./Models/VideoGamesDB')

const app = express()
const PORT = 4000

mongoose.connect('mongodb://localhost:27017/videogames').then(() => {
    console.log('Connected to MongoDB')
}).catch(e => console.log('Error connecting to MongoDB -> ', e))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.listen(PORT, () => {
    console.log('Server running at port -> ', PORT)
})

// Controladores

// get a main
app.get('/', (req, res) => {
    res.json({
        status: 'success',
        data: {message: 'API de posteos de VIDEOJUEGOS\n' +
                '/videogames - Regresa todos los posteos\n' +
                '/videogames/id - Regresa el posteo con el id dado'
            }
    })
})

// get a videogames
app.get('/videogames', async (req, res) => {
    try {
        const data = await VideoGamesDB.find({}, { __v: 0})
        res.status(201).json(data)
    } catch (e) {
        console.log(e)
        res.status(500).json({
            message: "Error al cargar base de datos",
            status: 500
        })
    }
})

// get a videogames por ID
app.get('/videogames/:id', async (req, res) => {
    try {
        const id = req.params.id
        const data = await VideoGamesDB.findById(id)
        if (!data)
            res.status(404).json({  message: "NOT FOUND", 
                                    status: 404
                                })

        res.status(201).json(data)
    } catch (e) {
        console.log(e)
        res.status(500).json({
            message: "Error al cargar videojuego",
            status: 500
        })
    }
})

// post 
app.post('/videogames', async (req, res) => {
    try {
        if (!req.body)
            return res.status(400).json( {message : "Datos incompletos"} )

        let {name, genre, company, author, releaseDate} = req.body

        // Quitar espacio en blanco
        if(name) name = name.trim()
        if(genre) genre = genre.map(e => e.trim())
        if(company) company = company.trim()
        if(author) author = author.trim()
        if(releaseDate) releaseDate = releaseDate.trim()

        if (!name || !genre || !company || !author || !releaseDate)
            return res.status(400).json( {message : "Datos incompletos"} )

        const post = {
            name,
            genre,
            company,
            author,
            releaseDate: new Date(releaseDate)
        }

        const newPost = await VideoGamesDB.create(post)
        res.status(201).json({
            message: "Agregado correctamente",
            status: 201,
            post: post
        })
    } catch (e) {
        console.log(e)
        res.status(500).json({
            message: "Error al agregar videojuego",
            status: 500
        })
    }
})

// patch
app.patch('/videogames/:id', async (req, res) => {
    try {
        const id = req.params.id 

        if(!id)
            return res.status(404).json({message: 'ID no encontrada'})
        
        if (!req.body)
            return res.status(400).json( {message : "Datos incompletos"} )

        let { name, genre, company, author, releaseDate} = req.body

        if(name) name = name.trim()
        if(genre) genre = genre.map(e => e.trim())
        if(company) company = company.trim()
        if(author) author = author.trim()
        if(releaseDate) releaseDate = releaseDate.trim()

        if (!name && !genre && !company && !author && !releaseDate)
            return res.status(400).json( {message : "Datos incompletos"} )

        const updatedVideoGame = await VideoGamesDB.findByIdAndUpdate(id, {name, genre, company, author, releaseDate})

        if (!updatedVideoGame)
            return res.status(404).json({message: "Not found. 404"})

        res.status(201).json({
            message: "Actualizado correctamente",
            status: 201,
            post: updatedVideoGame
        })
    } catch (e) {
        console.log(e)
        res.status(500).json({
            message: "Error al actualizar videojuego",
            status: 500
        })
    }
})

// DELETEEEEEEEEEEEEE
app.delete('/videogames/:id', async (req, res) => {
    try {
        const id = req.params.id

        if(!id)
            return res.status(404).json({message: 'ID no encontrada'})

        const deletedPost = await VideoGamesDB.findByIdAndDelete(id)

        if (!deletedPost)
            return res.status(404).json({message: "Not found. 404"})

        res.status(201).json({
            message: "Eliminado correctamente",
            status: 201,
            post: deletedPost
        })
    } catch (e){
        console.log(e)
        res.status(500).json({
            message: "Error al eliminar videojuego",
            status: 500
        })
    }
})

//////////////////////////// FIN DE CONTROLADORES


// MIDDLEWARES
app.use((req, res) => {
    return res.status(404).json({message: "NOT FOUND. 404"})
})

app.use((err, req, res) => {
    res.status(500).json({message: "Error de servidor"})
})

