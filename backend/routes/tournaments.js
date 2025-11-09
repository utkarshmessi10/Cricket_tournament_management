const express = require('express');
const router = express.Router();
const { pool } = require('../database');

// GET all tournaments
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Tournament ORDER BY start_date DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET tournament by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Tournament WHERE tournament_id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Tournament not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new tournament
router.post('/', async (req, res) => {
  try {
    const { name, start_date, end_date, organizer } = req.body;
    
    if (!name || !start_date) {
      return res.status(400).json({ error: 'Tournament name and start date are required' });
    }
    
    const [result] = await pool.execute(
      'INSERT INTO Tournament (name, start_date, end_date, organizer) VALUES (?, ?, ?, ?)',
      [name, start_date, end_date, organizer]
    );
    
    res.status(201).json({
      message: 'Tournament created successfully',
      tournament_id: result.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;