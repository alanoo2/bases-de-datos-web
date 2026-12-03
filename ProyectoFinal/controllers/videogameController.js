const createError= require('http-errors')
const db = require('../models/VideoGamesDB')

exports.getVideogame = async (req, res, next) => {
    try {
        const id = req.params.id
        const v = await db.findById(id)

        if(!v)
            return next(createError(404, "Videogame not found"))

        res.status(201).render('post', { v })
    } catch (e) {
        next(e)
    }
}

exports.getNew = (req, res, next) => {
    
    let name
    let genres
    let company
    let releaseDate
    let sales

    const validationErrors = req.flash('validationErrors')
    const data = req.flash('data')[0]

    if(data){
        name = data.name
        genres = data.genres
        company = data.company
        releaseDate = data.releasedate
        sales = data.sales
    }
 
    res.render('create', {validationErrors, name, genres, company, releaseDate, sales})
}

exports.createVideogame = async (req, res, next) => {
    try {
        console.log("DATOS DEL FORMULARIO:", req.body);
        const { name, genres, company, releasedate, sales} = req.body

        const post = await db.create({
            name, 
            genres, 
            company, 
            releaseDate: releasedate, 
            sales,
            author: res.locals.user.name
        })

        if(!post)
            return next(createError(400))

        res.redirect(303, `/videogames/id/${post._id}`)
    } catch (e) {
        console.log(e)
        const validationErrors = Object.values(e.errors).map(
            err => err.message 
        )
        req.flash('validationErrors', validationErrors)
        req.flash('data', req.body)

        res.redirect(303, '/videogames/new')
    }
}