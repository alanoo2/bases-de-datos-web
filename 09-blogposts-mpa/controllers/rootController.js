// Import models
const BlogPost = require('../models/BlogPost')

exports.getRoot = async (req, res, next)  => {
    try{
        const posts = await BlogPost.find({}, { title: 1, author: 1, postDate: 1 })

        console.log(posts)
        res.status(201).render('index', { posts })
    } catch (e) {
        // Invoke error handler
        next(e)
    }
    
}

exports.getAbout = (req, res, next) => {
    res.render('about')
}

exports.getContact = (req, res, next) => {
    res.render('contact')
}