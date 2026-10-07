const express = require('express')

const app = express()
const PORT = 3000
app.listen(PORT, () => {
    console.log(`Listening at port ${PORT}`)
})

// Base de datos de videojuegos
const db = [
    { 
        id: 1,
        name: "The Legend of Zelda: Ocarina of Time",
        genre: ["Action", "Adventure"],
        company: "Nintendo",
        postAuthor: "Alan",
        releaseDate: new Date("1998-11-21")
    },
    {
        id: 2, 
        name: "Super Mario 64",
        genre: ["Platformer"],
        company: "Nintendo",
        postAuthor: "Alan",
        releaseDate: new Date("1996-06-23")
    }
]

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

///////////////////////////////////////////
// Controladores con rutas y metodos HTTP
/* 
    GET
*/
app.get("/", (req, res) => {
    return res.json({message: "Pagina principal API videojuegos"})
})

app.get("/videogames", (req, res) => {
    return res.json(db)
})

app.get("/videogames/:id", (req, res) => {
    const idNum = parseInt(req.params.id)
    const game = db.find(g => g.id === idNum)

    if (!game) 
        return res.status(404).json({message: "404. Not Found"})

    return res.json(game)
})
/////////////////////////////// FIN GET

/* 
    POST    
*/
app.post("/videogames", (req, res) => {

    if (!req.body)
        return res.status(400).json({message: "Datos incompletos"})
    let {name, genre, company, postAuthor, releaseDate,} = req.body

    if (name) name = name.trim()
    if(genre) genre = genre.map(g => g.trim())
    if(releaseDate) releaseDate = new Date(releaseDate)
    if(company) company = company.trim()
    if(postAuthor) postAuthor = postAuthor.trim()

    if (!name || !genre || !releaseDate || !company || !postAuthor)
        return res.status(400).json({message: "Datos incompletos"})

    const newGame = {
        id: db.length+1,
        name: name,
        genre: genre,
        company: company,
        postAuthor: postAuthor,
        releaseDate: releaseDate,
    }

    db.push(newGame)
    return res.status(201).json({newGame})
})
/////////////////////////////// FIN POST

/* 
    PATCH
*/
app.patch("/videogames/:id", (req, res) => {
    const idNum = parseInt(req.params.id)
    const idxArr = db.findIndex(g => g.id === idNum)

    if (idxArr === -1)
        return res.status(404).json({message: "404. Not Found"})

    // Comprobaciones de los datos que se van a actualizar
    if (!req.body)
        return res.status(400).json({message: "Datos incompletos"})
    let {name, genre, company, postAuthor, releaseDate} = req.body


    if (!name && !genre && !releaseDate && !company && !postAuthor)
        return res.status(400).json({message: "Datos incompletos"})

    if (name) db[idxArr].name = name.trim()
    if (genre) db[idxArr].genre = genre.map(g => g.trim())
    if (releaseDate) db[idxArr].releaseDate = new Date(releaseDate)
    if (company) db[idxArr].company = company.trim()
    if (postAuthor) db[idxArr].postAuthor = postAuthor.trim()

    return res.json(db[idxArr])
})
/////////////////////////////// FIN PATCH

/*
    DELETE
*/
app.delete("/videogames/:id", (req, res) => {
    const idNum = parseInt(req.params.id)
    const idxArr = db.findIndex(g => g.id === idNum)

    if (idxArr === -1)
        return res.status(404).json({message: "404. Not Found"})

    const deletedGame = db.splice(idxArr, 1)[0]
    return res.json({message: "Videojuego eliminado", name: deletedGame.name})
})
//////////////////////////////// FIN DELETE


///////////////////////////////// FIN CONTROLADORES

// Errores y not found
app.use((req, res) => {
    res.status(404).json({message: "404. Not Found"})
})

app.use((err, req, res) => {
    res.status(500).json({message: "500. Internal Server Error"})
})