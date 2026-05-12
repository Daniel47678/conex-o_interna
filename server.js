require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

const apiRouter = require('./routes/index');

app.use(express.json());
app.use('/api', apiRouter);

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Servidor rodando em http://localhost:${port}`);
    });
}

module.exports = app;
