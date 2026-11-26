const db = require('../models/VideoGamesDB')

exports.getRoot = async (req, res, next) => {
    try{
        const posts = await db.find({}, {name: 1, company: 1, releaseDate: 1})

        res.render('index', { posts})
    } catch (e){
        next(e)
    }
}

exports.getAbout = (req, res, next) => {
    res.render('about')
}

exports.getContact = (req, res, next) => {
    res.render('contact')
}
