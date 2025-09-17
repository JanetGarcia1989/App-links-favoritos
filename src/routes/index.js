const express = require('express');
const router = express.Router(); //de express solo requiero el metodo llamado Router que devuelve un objeto y lo almaceno en una constante router. 


//Defino mi ruta inicial "/" a router 
router.get('/', (req, res)=>{
    res.render('index');
 });

module.exports = router;