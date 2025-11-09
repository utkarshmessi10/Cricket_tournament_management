const express = require('express');
const router = express.Router();
const { pool } = require('../database');

// GET all bookings
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        b.*,
        f.name as fan_name,
        f.email as fan_email,
        t.seat_no,
        t.price,
        m.match_date,
        v.name as venue_name,
        team1.team_name as team1_name,
        team2.team_name as team2_name,
        p.amount as payment_amount,
        p.status as payment_status
      FROM Booking b
      LEFT JOIN Fan f ON b.fan_id = f.fan_id
      LEFT JOIN Ticket t ON b.ticket_id = t.ticket_id
      LEFT JOIN Matchh m ON t.match_id = m.match_id
      LEFT JOIN Venue v ON m.venue_id = v.venue_id
      LEFT JOIN Team team1 ON m.team1_id = team1.team_id
      LEFT JOIN Team team2 ON m.team2_id = team2.team_id
      LEFT JOIN Payment p ON b.booking_id = p.booking_id
      ORDER BY b.booking_date DESC
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create booking with payment (using stored procedure)
router.post('/', async (req, res) => {
  try {
    const { fan_id, ticket_id, amount, payment_method } = req.body;
    
    if (!fan_id || !ticket_id || !amount || !payment_method) {
      return res.status(400).json({ error: 'All booking details are required' });
    }
    
    await pool.execute(
      'CALL BookTicket(?, ?, ?, ?)',
      [fan_id, ticket_id, amount, payment_method]
    );
    
    res.status(201).json({ message: 'Ticket booked successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET available tickets for a match
router.get('/tickets/match/:matchId', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT * FROM Ticket 
      WHERE match_id = ? AND is_booked = FALSE
      ORDER BY seat_no
    `, [req.params.matchId]);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;