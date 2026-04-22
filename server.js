const express = require("express");
const { Pool } = require("pg");
require("dotenv").config();
console.log("DB URL BEING USED:", process.env.DATABASE_URL);
const app = express();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.get("/locations", async (_req, res) => {
  try {
   const result = await pool.query('SELECT * FROM primary."LOCATIONS"');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

        
        