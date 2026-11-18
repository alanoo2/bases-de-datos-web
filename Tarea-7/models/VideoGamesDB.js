const mongoose = require('mongoose')

const Schema =  mongoose.Schema

const videoGamesSchema = new Schema({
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
        required: true
    }
})

const VideoGames = mongoose.model("Videogames", videoGamesSchema)

module.exports = VideoGames