const User =  require('../models/User')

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
            req.flash('validateErrors', ['Invalid email or password'])
            req.flash('data', req.body)
            return res.redirect(303, '/users/login')
        }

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

        res.redirect(303, '/users/login')
    }
}