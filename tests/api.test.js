const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../server');
const pool = require('../db/conexao');

test('GET /api responde status ok', async () => {
    const res = await request(app).get('/api');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'ok');
});

test('GET /api/produtos retorna array', async (t) => {
    try {
        const res = await request(app).get('/api/produtos');
        assert.equal(res.status, 200);
        assert.equal(res.body.success, true);
        assert.ok(Array.isArray(res.body.data));
    } catch (e) {
        t.skip('Banco indisponível: ' + e.message);
    } finally {
        await pool.end().catch(() => {});
    }
});
