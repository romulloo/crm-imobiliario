const pool = require("./banco");

async function inicializarBanco(){
    await pool.query(`
      CREATE TABLE IF NOT EXISTS corretores (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(120) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        senha_hash VARCHAR(255) NOT NULL,
        criado_em TIMESTAMP DEFAULT NOW()
      );
    `);

    await pool.query(` 
        CREATE TABLE IF NOT EXISTS imoveis (
        id SERIAL PRIMARY KEY,
        titulo VARCHAR(160) NOT NULL,
        tipo VARCHAR(40) NOT NULL,
        bairro VARCHAR(100) NOT NULL,
        valor NUMERIC(12, 2) NOT NULL,
        status VARCHAR(30) DEFAULT 'disponivel', 
        corretor_id INTEGER REFERENCES corretores(id),
        criado_em TIMESTAMP DEFAULT NOW()
        );
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(120) NOT NULL,
        telefone VARCHAR(30) NOT NULL,
        email VARCHAR(255),
        etapa VARCHAR(30) DEFAULT 'novo',
        imovel_id INTEGER REFERENCES imoveis(id) ON DELETE SET NULL,
        corretor_id INTEGER REFERENCES corretores(id),
        criado_em TIMESTAMP DEFAULT NOW()
        );
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS interacoes (
        id SERIAL PRIMARY KEY,
        lead_id INTEGER REFERENCES leads(id) ON DELETE CASCADE,
        corretor_id INTEGER REFERENCES corretores(id),
        descricao TEXT NOT NULL,
        criado_em TIMESTAMP DEFAULT NOW()
        );
    `);

    console.log("Tabelas do CRM Imobiliario verificadas no PostgrsSQL.");
}

module.exports = inicializarBanco;