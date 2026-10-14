 const mongoose = require("mongoose")
 
 const Schema = mongoose.Schema
 const videogamesSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    genre: {
        type: Array,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    author: {
        type: String,
        default: "Alan"
    }, 
    releaseDate: {
        type: Date,
        default: Date.now
    }
 })

 const Videogames = mongoose.model("Videogames", videogamesSchema)

 module.exports = Videogames