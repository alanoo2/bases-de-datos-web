// imporat mongoose
const mongoose = require('mongoose')
// obtener el objeto del esquema del paquete 
const Schema = mongoose.Schema

// Definir el esquema para los documentos de lso posteos de blog
const blogPostSchema = new Schema({
    title: {
        type: String,
        required: [true, 'Please provide a post title'],
        minlength: [3, "Title must have at least 3 characters"],
        maxlength: [150, "Title must be at most 150 characters long"],
        trim: true,
    },
    content: {
        type: String,
        required: [true, 'Please provide some content'],
        minlength: [10, "Title must have at least 10 characters"],
        maxlength: [20000, "Title must be at most 20,000 characters long"],
        trim: true,
    },
    author: {
        type: String,
        required: true
    },
    postDate: {
        type: Date,
        default: Date.now
    },
    views: {
        type: Number,
        default: 0
    }
})

// Crear modelo a partir del desquema (el nombre de la coleccion de documentos de 
// mongoose se toma del primer argumento en plural y en minusculas)
const BlogPost = mongoose.model("BlogPost", blogPostSchema)

// Exportar el modelo
module.exports = BlogPost