/**
 * Controladores para la autenticacion de usuarios y
 * la autoricazion de rutas de la aplicacion
 */
const User = require('../models/User')


exports.signup = async (req, res, next) => {
    // logica para registar un nuevo usuario
    try{
        // 
        const {name, email, password, passwordConfirm } = req.body

        const newUser = await User.create({
            name,
            email,
            password,
            passwordConfirm
        })

        console.log(newUser)
        if (!newUser)
            return next(createError(404)) 

        res.redirect(303, '/')
    } catch (e) {
        console.log(e)
        let validationErrors

        // VERIFICAR SI E LERROR ES POR EMAIL DUPLICADO (CODIGO 11000)
        if(e.code === 11000){
            validationErrors = ['Email already exists']
        } else {
            // Extraer los mensajes de error del objeto e
            validationErrors = Object.values(e.errors).map( err => err.message )
        }

        //console.log(validationErrors)
        // Guardar mensajes de error en la memoria flash
        req.flash('validationErrors', validationErrors)
        // Guardar informacion en la memoria flash
        req.flash('data', req.body)

        res.redirect(303, '/users/new')
    }
}

exports.signin = async (req, res, next) => {
    // logica para registar un nuevo usuario
    try{
        // 
        const {email, password} = req.body

        if(!email || !password){
            req.flash('validationErrors', ['Please provide both email and password'])

            req.flash('data', req.body)
            return res.redirect(303, '/users/login')
        }

        // BUSCAR USUARIO Y VERIFICAR CONTRASEÑA
        const user = await User.findOne( {email }).select('+password')

        // Verificar si usuario existe o la contraseña es correcta
        if (!user || !(await user.correctPassword(password))) {
            req.flash('validateErrors', ['Invalid email or password'])
            req.flash('data', req.body)
            return res.redirect(303, '/users/login')
        }

        res.redirect(303, '/')
    } catch (e) {
        console.log(e)
        let validationErrors

        // VERIFICAR SI E LERROR ES POR EMAIL DUPLICADO (CODIGO 11000)
        if(e.code === 11000){
            validationErrors = ['Email already exists']
        } else {
            // Extraer los mensajes de error del objeto e
            validationErrors = Object.values(e.errors).map( err => err.message )
        }

        //console.log(validationErrors)
        // Guardar mensajes de error en la memoria flash
        req.flash('validationErrors', validationErrors)
        // Guardar informacion en la memoria flash
        req.flash('data', req.body)

        res.redirect(303, '/users/login')
    }
}