const express = require('express');
const router = express.Router();
const { pool } = require('../database');

// GET all teams
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Team ORDER BY team_name');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET team by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Team WHERE team_id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Team not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new team
router.post('/', async (req, res) => {
  try {
    const { team_name, coach_name } = req.body;
    if (!team_name) {
      return res.status(400).json({ error: 'Team name is required' });
    }
    
    const [result] = await pool.execute(
      'INSERT INTO Team (team_name, coach_name) VALUES (?, ?)',
      [team_name, coach_name]
    );
    
    res.status(201).json({
      message: 'Team created successfully',
      team_id: result.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update team
router.put('/:id', async (req, res) => {
  try {
    const { team_name, coach_name } = req.body;
    
    const [result] = await pool.execute(
      'UPDATE Team SET team_name = ?, coach_name = ? WHERE team_id = ?',
      [team_name, coach_name, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Team not found' });
    }
    
    res.json({ message: 'Team updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE team
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM Team WHERE team_id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Team not found' });
    }
    
    res.json({ message: 'Team deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET team standings
router.get('/standings/all', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM TournamentStandings');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;