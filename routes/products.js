var express = require('express');
var router = express.Router();

// GET /products
router.get('/', function(req, res) {
  res.render('products', {
    title: 'Produtos',
    mensagem: 'Lista de produtos simples'
  });
});

// GET /products/1
router.get('/:id', function(req, res) {
  res.render('productDetail', {
    title: 'Detalhe do Produto',
    id: req.params.id
  });
});

module.exports = router;