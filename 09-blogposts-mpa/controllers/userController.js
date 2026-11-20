const UserDB = require('../models/User')

exports.getRegister = (req, res, next) => {
    let name
    let email 
    // Extraer de la memoria flash los mensajes de error
    const validationErrors = req.flash('validationErrors')
    const data = req.flash('data')[0] // se guarda en un arreglo

    if (data){
        name = data.name
        email = data.email
    }

    console.log(validationErrors)
    res.render('register', {validationErrors, name, email})
}


exports.getLogin = (req, res, next) => {
    let email 
    // Extraer de la memoria flash los mensajes de error
    const validationErrors = req.flash('validationErrors')
    const data = req.flash('data')[0] // se guarda en un arreglo

    if (data){
        email = data.email
    }

    console.log(validationErrors)

    res.render('login', {validationErrors, email})
}