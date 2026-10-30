const createError = require('http-errors')
// Import database model
const BlogPost = require('../models/BlogPost')

// Controller to show a specific post
exports.getPost = async (req, res, next) => {
    try{
        const id = req.params.id

        const post = await BlogPost.findById(id)

        if (!post)
            return next(createError(404))

        // ACTUALIZAR NUMERO DE VISTAS  
        

        res.status(201).render('post', { post })
    } catch (e) {
        next(e)
    }
}