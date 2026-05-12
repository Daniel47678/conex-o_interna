const express = require('express');
const router = express.Router();

const clientesRouter = require('./clientes');
const produtosRouter = require('./produtos');
const pedidosRouter = require('./pedidos');
const enderecosRouter = require('./enderecos');
const limitesRouter = require('./limites');

router.get('/', (req, res) => res.json({ status: 'ok', api: 'firma_db' }));

router.use('/clientes', clientesRouter);
router.use('/produtos', produtosRouter);
router.use('/pedidos', pedidosRouter);
router.use('/enderecos', enderecosRouter);
router.use('/limites', limitesRouter);

module.exports = router;
