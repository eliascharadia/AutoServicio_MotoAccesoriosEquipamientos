var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var bienvenidaRouter = require('./routes/bienvenida');

var usuariosRouter = require('./routes/admin/usuarios');
var dashboardRouter = require('./routes/admin/dashboard'); // Importar la ruta del dashboard
var usuarioRouter = require('./routes/auth');
var productosRouter = require('./routes/routes_productos');

var ventasRouter = require('./routes/routes_ventas');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

const session = require('express-session');

app.use(session({
  //clave para firmar la cookie de session
  secret: 'miClaveSecreta123', // Cambiar por una clave secreta fuerte en variables de entorno
  resave: false,
  saveUninitialized: false
}));


app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/bienvenida', bienvenidaRouter);

app.use('/admin', usuarioRouter);
app.use('/admin/login', usuariosRouter);
app.use('/admin/dashboard', dashboardRouter); // Ruta para el dashboard

app.use('/productos', productosRouter);

app.use('/ventas', ventasRouter);


// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
