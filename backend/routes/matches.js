const express = require('express');
const router = express.Router();
const { pool } = require('../database');

// GET all matches
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        m.*,
        t1.team_name as team1_name,
        t2.team_name as team2_name,
        tw.team_name as winner_name,
        v.name as venue_name,
        v.city as venue_city,
        tour.name as tournament_name
      FROM Matchh m
      LEFT JOIN Team t1 ON m.team1_id = t1.team_id
      LEFT JOIN Team t2 ON m.team2_id = t2.team_id
      LEFT JOIN Team tw ON m.winner_team_id = tw.team_id
      LEFT JOIN Venue v ON m.venue_id = v.venue_id
      LEFT JOIN Tournament tour ON m.tournament_id = tour.tournament_id
      ORDER BY m.match_date DESC, m.start_time DESC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET match by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        m.*,
        t1.team_name as team1_name,
        t2.team_name as team2_name,
        tw.team_name as winner_name,
        v.name as venue_name,
        v.city as venue_city,
        tour.name as tournament_name
      FROM Matchh m
      LEFT JOIN Team t1 ON m.team1_id = t1.team_id
      LEFT JOIN Team t2 ON m.team2_id = t2.team_id
      LEFT JOIN Team tw ON m.winner_team_id = tw.team_id
      LEFT JOIN Venue v ON m.venue_id = v.venue_id
      LEFT JOIN Tournament tour ON m.tournament_id = tour.tournament_id
      WHERE m.match_id = ?
    `, [req.params.id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Match not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new match (using stored procedure)
router.post('/', async (req, res) => {
  try {
    const { tournament_id, team1_id, team2_id, venue_id, match_date, start_time } = req.body;
    
    if (!tournament_id || !team1_id || !team2_id || !venue_id || !match_date || !start_time) {
      return res.status(400).json({ error: 'All match details are required' });
    }
    
    await pool.execute(
      'CALL ScheduleMatch(?, ?, ?, ?, ?, ?)',
      [tournament_id, team1_id, team2_id, venue_id, match_date, start_time]
    );
    
    res.status(201).json({ message: 'Match scheduled successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update match result
router.put('/:id/result', async (req, res) => {
  try {
    const { winner_team_id } = req.body;
    
    if (!winner_team_id) {
      return res.status(400).json({ error: 'Winner team ID is required' });
    }
    
    await pool.execute(
      'CALL RecordMatchResult(?, ?)',
      [req.params.id, winner_team_id]
    );
    
    res.json({ message: 'Match result recorded successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET upcoming matches
router.get('/upcoming/all', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        m.*,
        t1.team_name as team1_name,
        t2.team_name as team2_name,
        v.name as venue_name,
        v.city as venue_city,
        tour.name as tournament_name
      FROM Matchh m
      LEFT JOIN Team t1 ON m.team1_id = t1.team_id
      LEFT JOIN Team t2 ON m.team2_id = t2.team_id
      LEFT JOIN Venue v ON m.venue_id = v.venue_id
      LEFT JOIN Tournament tour ON m.tournament_id = tour.tournament_id
      WHERE m.status = 'Scheduled' AND m.match_date >= CURDATE()
      ORDER BY m.match_date ASC, m.start_time ASC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;