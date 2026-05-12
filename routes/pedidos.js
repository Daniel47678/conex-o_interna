const express = require('express');
const router = express.Router();
const pool = require('../db/conexao');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT p.numero, p.data_elaboracao,
                   c.codigo AS cliente_codigo, c.nome AS cliente_nome
            FROM Pedido p
            LEFT JOIN Cliente c ON c.codigo = p.id_cliente
        `);
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/:numero/itens', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT pr.codigo, pr.nome, pr.preco
            FROM Pedido_Produto pp
            JOIN Produto pr ON pr.codigo = pp.id_produto
            WHERE pp.id_pedido = ?
        `, [req.params.numero]);
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
