module.exports = {
    //Protege las rutas cuando el usuario no esta logueado
    isLoggedIn(req, res, next){
        if (req.isAuthenticated()) {
            return next();
        }
        return res.redirect('/signin');
    },

    //rutas que quiero evitar cuando el usuario ya esta logueado 
    isNotLoggedIn(req, res, next) {
        if (!req.isAuthenticated()) {
            return next();
        }
        return res.redirect('/profile');
    }


};