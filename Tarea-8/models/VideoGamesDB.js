const mongoose = require('mongoose')
const Schema =  mongoose.Schema

const videoGamesSchema = new Schema({
    name: {
        type: String,
        minlength: [3, "Name must be at least 3 characters long"],
        maxlength: [100, "Name must be at most 100 characters long"],
        required: [true, "Name is required"],
        trim: true
    },
    genres: {
        type: [String],
        validate: {
        validator: v => {
                return Array.isArray(v) && v.length > 0;
            },
                message: "Must have at least one genre"
        },
        required: [true, "Genres are required"]
    },
    company: {
        type: String,
        minlength: [3, "Company must be at least 3 characters long"],
        maxlength: [100, "Company must be at most 100 characters long"],
        trim: true,
        required: [true, "Company is required"]
    }, 
    releaseDate: {
        type: Date,
        trim: true,
        validate: {
            validator: value => {
                if(value instanceof Date) return true       // Valida que tenga un valor tipo Date
                return /^\d{2}-\d{2}-\d{4}$/.test(value)
            },
            message: "Please must be in format dd-mm-yyyy"
        },
        set: value => { // Si es tipo String y cumple con el formato dd-mm-yyyy lo convierte a un valor Date con formato reconocible por JS
            if (typeof value === 'string' && /^\d{2}-\d{2}-\d{4}$/.test(value) ){
                const [day, month, year] = value.split('-')
                return new Date(`${year}-${month}-${day}`)
            }
            return value
        },
        required: [true, "Release date is required"]
    },
    sales: {
        type: Number,
        min: [0, "Sales must be a positive number"],
        required: [true, "Sales is required"]
    },
    author: {
        type: String,
        trim: true,
        default: "Alan"
    },
    postedDate: {
        type: Date,
        default: Date.now
    }
})

const VideoGames = mongoose.model("Videogames", videoGamesSchema)

module.exports = VideoGames