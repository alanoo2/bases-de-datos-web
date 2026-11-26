var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// iportar flash y cookie
const flash = require('connect-flash')
const session = require('express-session')

var indexRouter = require('./routes/rootRoutes');
var usersRouter = require('./routes/usersRoutes');
const videogameRouter = require('./routes/videogameRoutes')

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// activar flash y cookie
app.use(
  session({
    name: 'cookieSession',
    secret: process.env.COOKIE_SECRET,
    resave: false,
    saveUninitialized: false
  })
)
app.use(flash())
// Prueba de diagnóstico temporal:
app.use((req, res, next) => {
  console.log('Ruta:', req.url, '| ¿Existe req.flash?:', typeof req.flash);
  next();
});

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/videogames', videogameRouter)

// catch 404 and forward to error handler
app.use((req, res, next) => {
  next(createError(404))
});

// error handler
app.use((err, req, res, next) => {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
