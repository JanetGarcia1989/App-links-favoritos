const express = require('express');
const router = express.Router();
const passport = require('passport')
const { isLoggedIn, isNotLoggedIn } = require('../lib/auth');

//GET
router.get('/signup', isNotLoggedIn, (req, res) => {
    res.render('auth/signup');
});


//POST -- para recibir los datos del formulario 
                //router.post('/signup', (req, res) => {
                    //console.log(req.body)
                    //passport.authenticate('local.signup', {
                       // successRedirect: '/profile',
                        //failureRedirect: '/signup',
                       // failureFlash: true

                   // })
                   // res.send('recibido');
                //});


//POST -- para recibir los datos del formulario
router.post('/signup', isNotLoggedIn, passport.authenticate('local.signup', {
    successRedirect: '/profile',
    failureRedirect: '/signup',
    failureFlash: true
}))

//GET 
router.get('/signin', isNotLoggedIn, (req, res) => {
    res.render('auth/signin');
});

//POST
router.post('/signin', isNotLoggedIn, (req,res, next) =>{
    passport.authenticate('local.signin', {
        successRedirect: '/profile',
        failureRedirect: '/signin',
        failureFlash: true
    })(req, res, next);
});

 //GET -- pagina de inicio
router.get('/profile', isLoggedIn, (req, res) => {
    res.render('profile');
});

//GET -- logout
router.get("/logout", isLoggedIn, (req, res, next) => {
    req.logOut(req.user, err => {
        if(err) return next(err);
        res.redirect("/signin");  
    });
});


module.exports = router;