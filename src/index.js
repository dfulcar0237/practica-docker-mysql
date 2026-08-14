const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

const config = {
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'test_db'
};

let db;

function connectDB() {
  db = mysql.createConnection(config);
  db.connect((err) => {
    if (err) {
      console.log('Error conectando a la BD, reintentando en 3s...');
      setTimeout(connectDB, 3000);
    } else {
      console.log('Conectado a MySQL');
    }
  });
}

connectDB();

app.get('/', (req, res) => {
  if (!db || db.state === 'disconnected') {
    return res.status(500).send('La base de datos aún no está lista');
  }

  db.query('SELECT "Conexion exitosa a MySQL" as msg', (err, rows) => {
    if (err) {
      res.status(500).send('Error en la consulta');
    } else {
      res.send(`<h1>Hola Mundo</h1><p>${rows[0].msg}</p>`);
    }
  });
});

app.listen(port, () => {
  console.log(`Server listo en puerto ${port}`);
});