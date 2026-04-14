var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
    res.send('respond with a resource');
});

module.exports = router;


var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
    res.render('users', {
        title: 'Usuários',
        mensagem: 'Lista de usuários'
    });
});

router.get('/:id', function(req, res) {
    res.render('userDetail', {
        title: 'Detalhe do Usuário',
        id: req.params.id
    });
});

module.exports = router;