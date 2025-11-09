const express = require('express');
const router = express.Router();
const { pool } = require('../database');

// GET tournament revenue
router.get('/revenue/tournament', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT t.name AS tournament_name, SUM(p.amount) AS total_revenue
      FROM Payment p
      JOIN Booking b ON p.booking_id = b.booking_id
      JOIN Ticket tk ON b.ticket_id = tk.ticket_id
      JOIN Matchh m ON tk.match_id = m.match_id
      JOIN Tournament t ON m.tournament_id = t.tournament_id
      WHERE p.status = 'Success'
      GROUP BY t.name
      ORDER BY total_revenue DESC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET match revenue
router.get('/revenue/match', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM MatchRevenue');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET match occupancy
router.get('/occupancy/match', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT m.match_id, v.name AS venue, 
             COUNT(tk.ticket_id) AS total_tickets,
             SUM(CASE WHEN tk.is_booked THEN 1 ELSE 0 END) AS booked_tickets,
             ROUND((SUM(CASE WHEN tk.is_booked THEN 1 ELSE 0 END) * 100 / COUNT(tk.ticket_id)), 2) AS occupancy_percent
      FROM Ticket tk
      JOIN Matchh m ON tk.match_id = m.match_id
      JOIN Venue v ON m.venue_id = v.venue_id
      GROUP BY m.match_id, v.name
      ORDER BY occupancy_percent DESC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET top performers
router.get('/performance/top-players', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT p.player_name, SUM(pp.runs_scored) AS total_runs, SUM(pp.wickets_taken) AS total_wickets
      FROM PlayerPerformance pp
      JOIN Player p ON pp.player_id = p.player_id
      GROUP BY p.player_name
      ORDER BY total_runs DESC, total_wickets DESC
      LIMIT 10
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET team win ratios
router.get('/teams/win-ratios', async (req, res) => {
  try {
    const [teams] = await pool.execute('SELECT team_id, team_name FROM Team');
    
    const teamsWithRatios = await Promise.all(
      teams.map(async (team) => {
        const [result] = await pool.execute(
          'SELECT GetTeamWinRatio(?) AS win_percentage',
          [team.team_id]
        );
        return {
          ...team,
          win_percentage: result[0].win_percentage
        };
      })
    );
    
    res.json(teamsWithRatios.sort((a, b) => b.win_percentage - a.win_percentage));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;