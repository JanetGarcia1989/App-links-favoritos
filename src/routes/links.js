const express = require('express');
const router = express.Router();
const pool = require('../database')
const { isLoggedIn } = require('../lib/auth');

// GET - CUANDO EL NAVEGADOR TRATE DE PEDIR UNA PETICION GET AL SERVIDOR
router.get('/add', isLoggedIn, (req, res) => {
 res.render('links/add');
}); 

//POST - TIENE EL MISMO NOMBRE PERO SE DIFRENCIA POR EL METODO HTTP
router.post('/add', isLoggedIn, async (req, res) =>{
    //console.log(req.body)

    const { title, url, description } = req.body;
    const newLink = {
        title,
        url,
        description, 
        user_id: req.user.id
    };
    
    await pool.query('INSERT INTO links set ?', [newLink]);
    //console.log(newLink); 
    req.flash('success', 'Link Saved Successfully');
    res.redirect('/links')
});

//GET -- TRAE LOS LINKS
router.get('/', isLoggedIn, async (req, res) => {
    const links = await pool.query('SELECT * FROM links WHERE user_id = ?', [req.user.id]);
    console.log(links);
    res.render('links/list', { links }); 
   
});

//DELETE -- DESDE ID EN LA URL trae los datos con GET 
router.get('/delete/:id', isLoggedIn, async (req, res) => {
    //console.log(req.params.id);
const { id } = req.params;
await pool.query('DELETE FROM links WHERE ID = ?', [id]);
req.flash('success', 'Links Removed Successfully')
res.redirect('/links');
});

//PUT -- DESDE ID trae los datos con GET y los almacena con POST
router.get('/edit/:id', isLoggedIn, async (req, res) =>{
    const { id } = req.params;
    //console.log(id);
    const links = await pool.query('SELECT * FROM links WHERE id = ?', [id]);
    //console.log(link[0]);
    res.render('links/edit', { link: links[0]});
});

router.post('/edit/:id', async (req, res) => {
    const { id } = req.params;
    const { title, description, url } = req.body;
    const newLink = {
        title,
        description, 
        url
    }
    //console.log(newLink);
    await pool.query('UPDATE links set ? WHERE id = ?', [newLink, id]);
    req.flash('success','Link Updated Successfully');
    res.redirect('/links');
});




module.exports = router;