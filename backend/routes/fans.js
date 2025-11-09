const express = require('express');
const router = express.Router();
const { pool } = require('../database');

// GET all fans
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Fan ORDER BY name');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new fan
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, city } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    
    const [result] = await pool.execute(
      'INSERT INTO Fan (name, email, phone, city) VALUES (?, ?, ?, ?)',
      [name, email, phone, city]
    );
    
    res.status(201).json({
      message: 'Fan registered successfully',
      fan_id: result.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;