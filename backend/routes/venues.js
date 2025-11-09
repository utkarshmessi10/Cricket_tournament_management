const express = require('express');
const router = express.Router();
const { pool } = require('../database');

// GET all venues
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Venue ORDER BY name');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET venue by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Venue WHERE venue_id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Venue not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new venue
router.post('/', async (req, res) => {
  try {
    const { name, city, capacity } = req.body;
    
    if (!name || !capacity) {
      return res.status(400).json({ error: 'Venue name and capacity are required' });
    }
    
    const [result] = await pool.execute(
      'INSERT INTO Venue (name, city, capacity) VALUES (?, ?, ?)',
      [name, city, capacity]
    );
    
    res.status(201).json({
      message: 'Venue created successfully',
      venue_id: result.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;