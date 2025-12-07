const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || 'postgres',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'examen',
  port: 5432
});

app.get('/api/test', async (req,res)=>{
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ok:true, time: result.rows[0].now});
  } catch(e){
    res.status(500).json({error:e.message});
  }
});

app.listen(3000, ()=> console.log("Backend on 3000"));
