// imporat mongoose
const mongoose = require('mongoose')
// obtener el objeto del esquema del paquete 
const Schema = mongoose.Schema

// Definir el esquema para los documentos de lso posteos de blog
const blogPostSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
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