const express = require('express');
const router = express.Router();
const pool = require('../db/conexao');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM LimiteDeCredito');
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
