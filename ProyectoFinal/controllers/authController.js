const User =  require('../models/User')
const jwt = require('jsonwebtoken')

exports.registerPost = async (req, res, next) => {
    try {
        const { name, email, password, confirmPassword} = req.body

        const newUser = await User.create({
            name,
            email,
            password,
            confirmPassword
        })

        if (!newUser)
            return next(createError(404))

        // CREAR WEBTOKEN
        const token = jwt.sign({ id: newUser._id},
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        )

        const cookieOptions = {
            expires: new Date(
                Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000
            ),
            httpOnly: true
        }

        res.cookie('jwt', token, cookieOptions)
        res.redirect(303, '/')
    } catch (e) {
        let validationErrors

        if(e.code === 11000)
            validationErrors = ['Email already exists']
        else {
            console.log(e)
            validationErrors = Object.values(e.errors).map( err => err.message )
        }

        req.flash('validationErrors', validationErrors)
        req.flash('data', req.body)

        res.redirect(303, '/users/register')
    }
}

exports.loginPost = async (req, res, next) => {
    try {
        const { email, password } = req.body
        
        if(!email || !password){
            req.flash('validationErrors', ['Please provide both email and password'])

            req.flash('data', req.body)
            return res.redirect(303, '/users/login')
        }

        const user = await User.findOne({ email }).select('+password')

        if (!user || !(await user.correctPassword(password))) {
            req.flash('validationErrors', ['Invalid email or password'])
            req.flash('data', req.body)
            return res.redirect(303, '/users/login')
        }

        // Autorizacion UTILIZANDO WEBTOKEN
        const token = jwt.sign({ id: user._id},
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        )

        const cookieOptions = {
            expires: new Date(
                Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000
            ),
            httpOnly: true
        }

        res.cookie('jwt', token, cookieOptions)
        res.redirect(303, '/')
    } catch (e) {
        let validationErrors
        console.log("ERROR " + e)
        if(e.code === 11000)
            validationErrors = ['Email already exists']
        else {
            console.log(e)
            validationErrors = Object.values(e.errors).map( err => err.message )
        }

        req.flash('validationErrors', validationErrors)
        req.flash('data', req.body)

        res.redirect(303, '/users/login')
    }
}

exports.logout = (req, res, next) => {
    const cookieOptions = {
        expires: new Date(Date.now() + 1000 ),
        httpOnly: true
    }
    res.cookie('jwt', 'loggedout', cookieOptions)
    res.redirect(303, '/')
}

exports.protect = async (req, res, next) => {
    try {
        const token = req.cookies.jwt

        if(!token)
            return res.redirect(303, '/')

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const currentUser = await User.findById(decoded.id)

        if(!currentUser)
            return res.redirect(303, '/')

        req.user = currentUser
        next()
    } catch (e) {
        return res.redirect(303, '/')
    }
}

exports.isLoggedIn = async (req, res, next) => {
    try {
        res.locals.user = undefined

        const token = req.cookies.jwt
        if(!token)
            return next()

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const currentUser = await User.findById(decoded.id)

        if(!currentUser)
            return next()

        res.locals.user = currentUser
        next()
    } catch (e) {
        return next()
    }
}

