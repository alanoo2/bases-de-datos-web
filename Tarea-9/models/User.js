const mongoose = require('mongoose')
const Schema = mongoose.Schema
const validator = require('validator')
const bcrypt = require('bcryptjs')

const userSchema = new Schema({
    name: {
        type: String,
        require: [true, 'Please provide your name'],
        minlength: [2, 'Name must have at least 2 characters'],
        maxlength: [100, 'Name must be at most 100 characters long']
    },
    email: {
        type: String,
        require: [true, 'Please provide an email'],
        lowercase: true,
        unique: true,
        validate: [validator.isEmail, 'Please provide a valid email']
    },
    password: {
        type: String,
        require: [true, "Please provide a password"],
        minlength: [8, 'Password mush have at least 8 characters'],
        select: false, // NO MOSTRAR LA CONTRASE;A AL CONSULTAR LOS DATOS DEL USUARIO   
    },
    passwordConfirm: {
        type: String,
        require: [true, "Please provide a password"],
        minlength: [8, 'Password mush have at least 8 characters'],
        select: false, // NO MOSTRAR LA CONTRASE;A AL CONSULTAR LOS DATOS DEL USUARIO   
        validate: {
            validator: function(pass) {
                return pass === this.password
            },
            message: 'Passwords are not the same'
        }
    },
})

userSchema.pre('save', async function(next) {
    if (!this.isModified('password')){
        return next
    }

    this.password = await bcrypt.hash(this.password, 12)
    this.passwordConfirm = undefined

    return next
})

userSchema.methods.correctPassword = async function(candidatePassword){
    return await bcrypt.compare(candidatePassword, this.password)
}

const User = mongoose.model('User', userSchema)

module.exports = User

