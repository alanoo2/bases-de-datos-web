const userDB =  require('../models/User')

exports.registerGet = (req, res, next) => {

    let name
    let email

    const validationErrors = req.flash('validationErrors')
    const data =  req.flash('data')[0]

    if(data){
        name = data.name
        email = data.email
    }

    res.render('register', {validationErrors, name, email})
}


exports.loginGet = (req, res, next) => {

    let email

    const validationErrors = req.flash('validationErrors')
    const data =  req.flash('data')[0]

    if(data){
        email = data.email
    }

    res.render('login', {validationErrors, email})
}