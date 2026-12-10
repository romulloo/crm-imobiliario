const path = require("path");
require("dotenv").config({ path:
    path.resolve(__dirname, "../../.env") });

const { Pool } = require("pg");

if (!process.env.DATABASE_URL){
    throw new Error("DATABASe_URL não encontrada no arquivo .env");
}

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
})

module.exports = pool;