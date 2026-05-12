const express = require('express');
const router = express.Router();
const pool = require('../db/conexao');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM Produto');
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/:codigo', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM Produto WHERE codigo = ?', [req.params.codigo]);
        if (!rows[0]) return res.status(404).json({ success: false, error: 'Produto não encontrado' });
        res.json({ success: true, data: rows[0] });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
