const express = require('express');
const router = express.Router();
const db = require('../model/task');


router.get('/', (req, res) => {
  db.query('SELECT * FROM tasks', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


router.post('/', (req, res) => {
  const { text, category, completed, date } = req.body;
  db.query(
    'INSERT INTO tasks (text, category, completed, date) VALUES (?, ?, ?, ?)',
    [text, category, completed, date],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ id: result.insertId, text, category, completed, date });
    }
  );
});


router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM tasks WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Task deleted' });
  });
});


router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { text } = req.body;
  db.query('UPDATE tasks SET text = ? WHERE id = ?', [text, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Task updated' });
  });
});


router.patch('/:id/toggle', (req, res) => {
  const { id } = req.params;
  db.query(
    'UPDATE tasks SET completed = NOT completed WHERE id = ?',
    [id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Completion toggled' });
    }
  );
});

module.exports = router;
