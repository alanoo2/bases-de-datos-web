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

exports.getNew = (req, res, next) => {
    
    let title
    let content 
    // Extraer de la memoria flash los mensajes de error
    const validationErrors = req.flash('validationErrors')
    const data = req.flash('data')[0] // se guarda en un arreglo

    if (data){
        title = data.title
        content = data.content
    }

    console.log(validationErrors)
    
    res.render('create', {validationErrors, title, content})
}

exports.createPost = async (req, res, next) => {
    try{
        let {title, content} = req.body 

        // Al final, el autor del posteo sera el usuario que inicia sesion
        // Temporalmnete se isara un autor fijo
        const author = res.locals.user.name

        // Crear posteo
        const post = await BlogPost.create ({
            title,
            content,
            author
        })

        // verificar si no se creo el codumento
        if (!post)
            return next(createError(400))
        
        res.redirect(303, `/posts/id/${post._id}`)
    } catch (e){

        const validationErrors = Object.values(e.errors).map(
            err => err.message
        )
        
        //console.log(validationErrors)
        // Guardar mensajes de error en la memoria flash
        req.flash('validationErrors', validationErrors)
        // Guardar informacion en la memoria flash
        req.flash('data', req.body)
       
        // Redirigir a la pagina del formulario
        res.redirect(303, '/posts/new')
    }
}