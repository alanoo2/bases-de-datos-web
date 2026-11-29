/**
 * Controladores para la autenticacion de usuarios y
 * la autoricazion de rutas de la aplicacion
 */
const User = require('../models/User')
const jwt = require('jsonwebtoken')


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

        /**
         * Autorizacion utilizando JSON Web Token JWT para usuario recien registrado
        */
        // Crear un token JWT 
        const token = jwt.sign({ id: newUser._id }, 
            process.env.JWT_SECRET, 
            {expiresIn: process.env.JWT_EXPIRES_IN}
        )
        /**
         * Establecer las opciones de la cookie donde se almacenara
         * el token JWT para que la cookie expire al mismo tiempo
         * que el token JWT
         */
        const cookieOptions = {
            expires: new Date(
                Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000,
            ),
            httpOnly: true, // La cookie no puede ser accedida por JavaScript del lado 
        }
        // Crear la cookie con el token JWT y las opciones definidas 
        // especificando el nombre de la cookie como 'jwt'
        // La cookie se almacena en el objeto de la respuesta 
        // y se enviara al cliente en la cabecera de la 
        // respuesta HTTP
        res.cookie('jwt', token, cookieOptions)

        /*console.log(newUser)
        if (!newUser)
            return next(createError(404)) */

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
        /**
         * Autenticacion del usuario utilizano su correo
         * electronico y contraseña
         */
        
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

        /**
         * Autorizacion utilizando JSON Web Token JWT para usuario iniciando sesion
        */
        // Crear un token JWT 
        const token = jwt.sign({ id: user._id }, 
            process.env.JWT_SECRET, 
            {expiresIn: process.env.JWT_EXPIRES_IN}
        )
        /**
         * Establecer las opciones de la cookie donde se almacenara
         * el token JWT para que la cookie expire al mismo tiempo
         * que el token JWT
         */
        const cookieOptions = {
            expires: new Date(
                Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000,
            ),
            httpOnly: true, // La cookie no puede ser accedida por JavaScript del lado 
        }
        // Crear la cookie con el token JWT y las opciones definidas 
        // especificando el nombre de la cookie como 'jwt'
        // La cookie se almacena en el objeto de la respuesta 
        // y se enviara al cliente en la cabecera de la 
        // respuesta HTTP
        res.cookie('jwt', token, cookieOptions)

        console.log(token)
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

/**
 * Funcion para cerrar la sesion del usuario eliminando
 * el JWT de la cookie del cliente y redirigiendo al
 * usuario a la pagina principal
 */
exports.logout = (req, res, next) => {
    // Establecer opciones de la cookie para eliminar el JWT
    // del cliente
    const cookieOptions = {
        // Establecer la fecha de expiracoin de la cookie
        // 10 segundos despues de la fecha actual para que la 
        // cookie tenga tiempo de expirar y eliminarse el JWT del cliente
        expires: new Date(Date.now() + 10000),
        // la cookie no puede ser accedida por Javascript del lado del cliente
        httpOnly: true
    }

    // Crear la cookie sobreescribiendo el JWT para hacerlo invalido
    // y establecer las opciones definidas
    res.cookie('jwt', 'loggedout', cookieOptions)
    // Redirigir al usuario a la pagina principal
    res.redirect(303, '/')
}

/**
 * Controlador para protegerrutas de  aaplicacion y permitir
 * el acceso solo a usuarios autenticados mediante la verificacion del email y contraseña
 * y la validacion del token JWT almacenado en la cookie
 */
exports.protect = async (req, res, next) => {
    try {
        // verificar si el token JWT esta presente en la cookie
        const token = req.cookies.jwt

        if (!token){
            // si no hay token, redirigir a main page
            const err = new Error('No se ha encontrado la pagina')
            err.status = 401
            return next(err) //res.redirect(303, '/')
        } 

        // verificar la validez del token JWT utilizando la 
        // palabra secreta y regresar el 'payload' decodificado
        // si el token es valido; si falla la verificacion,
        // se lanzara una excepcion que sera atrapada en el bloque catch
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // oBTENEMOs el usuario de la base dde datos utilizando el 
        // ID guardado en el 'payload' del token JWT decodificado
        const currentUser = await User.findById(decoded.id)

        // Si nop encuentra el usuario, redirifir al usuario a la 
        // main page
        if (!currentUser) 
            return res.redirect(303, '/')

        // Si todo es correct, guardar el usuario en la objeto
        // de la peticion (req) para que este disponible en los
        // controladores siguientes y permitir el accesod a la ruta protegida
        req.user = currentUser

        // Llamar a la siguiente funcion del middleware
        next()

    } catch (e) {
        console.log(e)
        // redirigir a la pagina main
        res.redirect(303, '/')
    }
}

/**
 * Controlador para verificar si un usuario ha iniciado sesion
 * permitir mostrar u ocultar ciertos elementos de la interfaz
 * segun el estado de autenticacion del usuario
 */
exports.isLoggedIn = async (req, res, next) => {
    try {
        // Asumir que el usuario no ha iniciado sesion
        // Guardar en variable locals de la peticion (res)
        // un valor undefined para indicar que no hay usuario
        // autenticado 
        // La variable locals es un objeto que se utiliza para 
        // almacenar datos que estaran disonibles 
        // para las vistas EJS renderizadas
        res.locals.user = undefined

        // verificar si el token JWT esta presente en la cookie
        const token = req.cookies.jwt

        if (!token) // si no hay token, redirigir a main page
            return next()
            // return res.redirect(303, '/')

        // verificar la validez del token JWT utilizando la 
        // palabra secreta y regresar el 'payload' decodificado
        // si el token es valido; si falla la verificacion,
        // se lanzara una excepcion que sera atrapada en el bloque catch
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // oBTENEMOs el usuario de la base dde datos utilizando el 
        // ID guardado en el 'payload' del token JWT decodificado
        const currentUser = await User.findById(decoded.id)

        // Si nop encuentra el usuario, redirifir al usuario a la 
        // main page
        if (!currentUser) 
            return next()

        // Si todo es correcto, guardar el usuario en la varibale
        // locals de la respuesta (res) para que este disponible en 
        // las vistas EJS renderizdas y permitir mostrar u ocultar
        // ciertos elementos de la inteerfaz de usuario 
        // segun el estado de autenticacion del usuario
        res.locals.user = currentUser

        // Pasar a siguiente funcion
        next()
    } catch (e) {
        console.log(e)
        next()
    }
}