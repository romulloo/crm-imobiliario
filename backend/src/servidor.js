const express = require("express");
const cors = require("cors");
const inicializarBanco = require("./inicializarBanco");

const app = express();
const PORTA = process.env.PORT || 4000;

app.use(cors({origin: "http://localhost:3000" }));
app.use(express.json());

app.get("/saude", (req, res) => {
    res.json({status: "ok", servico: "crm-imobiliario"});
});


inicializarBanco()
    .then(() => {
        app.listen(PORTA, () => {
            console.log(`API CRM Imobiliário rodando na porta ${PORTA}`);
        });
    })
    .catch((erro) => {
        console.error("Erro ao iniciar banco:",
        erro.message);
        process.exit(1);
    });