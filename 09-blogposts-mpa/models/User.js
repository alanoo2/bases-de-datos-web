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

/* 
    Middleware de mongoose para ejecutar una funcuions antes de guardar
    un documento de usuario en la base de datos,
    Ademas, eliminar el cmapo passwordConfirm del documento antes de
    guardarlo
*/
userSchema.pre('save', async function(next) {
    //verificar si no se modifico la contraseña, para no encriptar una contraseña ya encriptada
    if (!this.isModified('password')){
        // no continuar con la encriptacion de la contraseña y continuar 
        // con la ejecucion del siguiente middleware
        return next
    }

    // Encriptar la contrasñea del susuario antes de guardarla en la 
    // base de datos y reemplazar el valor del campo password por la 
    // contraseña encriptada
    this.password = await bcrypt.hash(this.password, 12)

    // no guardar em campo passwordConfirm en la base de datos
    this.passwordConfirm = undefined
    // continuar con la ejecucion del siguiente middleware
    return next
})

/**
 * Metodo de instancia para verificar si la 
 * contraseña ingresada por el usuario
 * corresponde con la contraseña encriptada guardada
 */
userSchema.methods.correctPassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password)
}

// Crear modelo a partir del esquema
const User = mongoose.model('User', userSchema)

module.exports = User