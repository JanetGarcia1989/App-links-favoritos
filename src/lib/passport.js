const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const pool = require('../database');

passport.use('local.signin', new LocalStrategy({
    usernameField: 'username',
    passwordField: 'password',
    passReqToCallback: true
}, async (req, username, password, done) => {
    console.log(req.body)
    //console.log(username)
    //console.log(password)

    
    //VALIDACION DE USUARIO Y CONTRASEÑA 
    const rows = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
    if(rows.length > 0) {
        const user = rows[0];
        if (password === user.password) {
            done(null, user, req.flash('success','Welcome ' + user.username));
        } else {
            done(null, false, req.flash('message','Incorrect Password'));
        }      
    } else {
        return done(null, false, req.flash('message','The Username does not exists'));
    }
}));

passport.use('local.signup', new LocalStrategy({
    usernameField: 'username',
    passwordField: 'password',
    passReqToCallback: true
}, async (req, username, password, done)=> {
    const { fullname } = req.body;
    const newUser = {
        username,
        password,
        fullname
    };
    const result = await pool.query('INSERT INTO users SET ?', [newUser]);
    newUser.id = result.insertId;
    return done(null, newUser);
    //console.log(result);
    //console.log(req.body);
}));

//Guardando el id del usuario 
passport.serializeUser((user, done) => {
    done(null, user.id);
});

//Para saber si el id ya existe en la base de datos 
passport.deserializeUser(async (id, done)=> {
    const rows = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    done(null, rows[0]); 
});