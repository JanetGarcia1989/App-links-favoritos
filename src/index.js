const express = require ('express');
const morgan = require ('morgan');
const {engine} = require('express-handlebars');
const path = require('path');
const flash = require('connect-flash');
const session = require('express-session');
const MySQLStore = require("express-mysql-session")(session);
const { database } = require('./keys.js');
const passport = require('passport');


//initialization
const app = express(); // ejecuta express y lo almacena en una constante app.
require('./lib/passport.js');

//settings

app.set('port', process.env.PORT || 4000 ); // valida si existe un puerto en el SO, si no existe usa el puerto 4000.

app.set('views', path.join(__dirname, 'views')); // plantillas de handlebars para las vistas. 
app.engine('.hbs', engine({
    defaultLayout: 'main',
    layoutsDir: path.join(app.get('views'), 'layouts'), // indica que layouts esta dentro de views. 
    partialDir: path.join(app.get('views'), 'partials'),
    extname: '.hbs',
    helpers: require('./lib/handlebars')

}));
app.set('view engine', '.hbs');

//Middlewares
app.use(session({
    secret: 'faztmysqlnodesession',
    resave: false,
    saveUninitialized: false,
    store: new MySQLStore(database)
}));
app.use(flash());
app.use(morgan('dev')); //para ver que llega al servidor. 
app.use(express.json()); // PARA QUE MI APP RECIBA JSON 
app.use(express.urlencoded({extended: false})); // Para poder aceptar desde el formulario los datos del usuario. 
app.use(passport.initialize());
app.use(passport.session());

//Global Variables
app.use((req, res, next)=>{
    app.locals.success = req.flash('success');
    app.locals.message = req.flash('message');
    app.locals.user = req. user;
    next();
});


//Routes
app.use(require('./routes/index.js')); // app requiere desde la carpeta routes el archivo index.js(no es necesario poner el archivo porque lo busca automaticamente)
app.use(require('./routes/authentication.js'));
app.use('/links', require('./routes/links.js')); //agrega a la URL /links para entrar 

//Public
app.use(express.static(path.join(__dirname, 'public')));

//Starting the server
app.listen(app.get('port'), () =>{
    console.log('Server on port', app.get('port'));
});