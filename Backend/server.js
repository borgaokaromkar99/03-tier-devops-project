const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = {
  host: process.env.DB_HOST || 'database',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'rootpassword',
  database: process.env.DB_NAME || 'devops_project_db'
};

let db;

function connectWithRetry() {
  db = mysql.createConnection(dbConfig);
  db.connect((err) => {
    if (err) {
      console.log('Database ready nahi hai, 5 second mein retry kar rahe hain...', err.message);
      setTimeout(connectWithRetry, 5000);
    } else {
      console.log('MySQL Database se successfully connect ho gaya!');
    }
  });
}

connectWithRetry();

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend API sehatmand hai!' });
});

app.get('/api/tasks', (req, res) => {
  db.query('SELECT * FROM tasks ORDER BY id DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'Title zaroori hai' });

  db.query('INSERT INTO tasks (title) VALUES (?)', [title], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, title });
  });
});

const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend server port ${PORT} par chal raha hai`);
});
