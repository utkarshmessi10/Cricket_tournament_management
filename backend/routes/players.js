const express = require('express');
const router = express.Router();
const { pool } = require('../database');

// GET all players
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT p.*, t.team_name 
      FROM Player p 
      LEFT JOIN Team t ON p.team_id = t.team_id 
      ORDER BY p.player_name
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET players by team
router.get('/team/:teamId', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT p.*, t.team_name 
      FROM Player p 
      LEFT JOIN Team t ON p.team_id = t.team_id 
      WHERE p.team_id = ?
      ORDER BY p.player_name
    `, [req.params.teamId]);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET player by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT p.*, t.team_name 
      FROM Player p 
      LEFT JOIN Team t ON p.team_id = t.team_id 
      WHERE p.player_id = ?
    `, [req.params.id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Player not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new player
router.post('/', async (req, res) => {
  try {
    const { player_name, age, role, team_id } = req.body;
    
    if (!player_name || !age || !role) {
      return res.status(400).json({ error: 'Player name, age, and role are required' });
    }
    
    const [result] = await pool.execute(
      'INSERT INTO Player (player_name, age, role, team_id) VALUES (?, ?, ?, ?)',
      [player_name, age, role, team_id]
    );
    
    res.status(201).json({
      message: 'Player created successfully',
      player_id: result.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update player
router.put('/:id', async (req, res) => {
  try {
    const { player_name, age, role, team_id } = req.body;
    
    const [result] = await pool.execute(
      'UPDATE Player SET player_name = ?, age = ?, role = ?, team_id = ? WHERE player_id = ?',
      [player_name, age, role, team_id, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Player not found' });
    }
    
    res.json({ message: 'Player updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE player
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM Player WHERE player_id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Player not found' });
    }
    
    res.json({ message: 'Player deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET top batsmen
router.get('/stats/top-batsmen', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM TopBatsmen');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;