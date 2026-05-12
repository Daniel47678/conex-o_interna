const express = require('express');
const router = express.Router();
const pool = require('../db/conexao');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT c.codigo, c.nome, c.sobreNome, c.cpf, c.telefone,
                   l.nome AS limite, e.logradouro, e.numero, e.cidade, e.cep
            FROM Cliente c
            LEFT JOIN LimiteDeCredito l ON l.id_limite = c.id_limite
            LEFT JOIN Endereco e ON e.id_endereco = c.id_endereco
        `);
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/:codigo', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM Cliente WHERE codigo = ?', [req.params.codigo]);
        if (!rows[0]) return res.status(404).json({ success: false, error: 'Cliente não encontrado' });
        res.json({ success: true, data: rows[0] });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
