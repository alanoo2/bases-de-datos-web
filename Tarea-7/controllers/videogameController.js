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