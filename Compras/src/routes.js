const express = require('express');
const raizControllers = require('./controllers/raizControllers');
const fornecControllers = require('./controllers/fornecControllers');
const prodControllers = require('./controllers/prodControllers');
const clientControllers = require('./controllers/clientControllers');
const compControllers = require('./controllers/compControllers');

const routes = express.Router();

routes.get('/',raizControllers.raiz);
// Rotas da tabela fornecedor 
routes.get('/fornecedorcod', fornecControllers.searchFornecedorAllCod);
routes.get('/fornecedornome', fornecControllers.searchFornecedorAllNome);
routes.get('/fornecedorByNome/:nome', fornecControllers.searchFornecedorByNome);
routes.post('/fornecedor',fornecControllers.create);
routes.put('/fornecedor/:codfor',fornecControllers.updatefor);

// Rotas da tabela produtos
routes.get('/produtos', prodControllers.searchProdAllCod);

// Rotas da tabela clientes
routes.get('/clientes', clientControllers.searchClientAllCod);

// Rotas da tabela compras
routes.get('/compras', compControllers.searchCompAllCod);
routes.post('/compras', compControllers.CreateComp);

module.exports = routes;