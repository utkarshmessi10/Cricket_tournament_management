# Database Setup Instructions

## Prerequisites
1. **MySQL Server** installed and running
2. **MySQL Workbench** or similar database client (optional but recommended)

## Setup Steps

### 1. Create Database and Import Schema
```sql
-- Option 1: If you have MySQL command line
mysql -u root -p < ../dbcricket.sql

-- Option 2: Using MySQL Workbench
-- Open MySQL Workbench
-- Connect to your MySQL server
-- Open the file ../dbcricket.sql
-- Execute the script
```

### 2. Verify Database Creation
```sql
-- Connect to MySQL and run:
USE cricket;
SHOW TABLES;

-- You should see these tables:
-- Booking, Fan, Matchh, MatchUmpire, Payment
-- Player, PlayerPerformance, Team, Ticket
-- Tournament, Umpire, Venue
```

### 3. Update Backend Configuration
Edit `backend/.env` with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=cricket
PORT=5000
```

### 4. Test Database Connection
Run the backend server and check for:
```
✅ Database connected successfully
```

## Default Data
The SQL script includes sample data:
- 2 Teams (CSK, MI)
- 3 Players
- 1 Venue (M. A. Chidambaram Stadium)
- 1 Tournament (IPL 2025)
- Sample matches, tickets, and bookings

## Troubleshooting

### Connection Issues
- Ensure MySQL server is running
- Check username/password in .env file
- Verify database name exists
- Check MySQL port (default 3306)

### Permission Issues
```sql
-- Grant permissions to user:
GRANT ALL PRIVILEGES ON cricket.* TO 'your_username'@'localhost';
FLUSH PRIVILEGES;
```

### Import Errors
- Ensure MySQL version compatibility
- Check for syntax errors in SQL file
- Verify all dependencies are installed

## Advanced Features
The database includes:
- **Triggers**: Auto-update player stats and team wins
- **Stored Procedures**: ScheduleMatch, BookTicket, RecordMatchResult
- **Functions**: GetTeamWinRatio, CalcFantasyPoints
- **Views**: TopBatsmen, TournamentStandings, MatchRevenue

## Sample Queries for Testing
```sql
-- View all teams
SELECT * FROM Team;

-- View tournament standings
SELECT * FROM TournamentStandings;

-- View top batsmen
SELECT * FROM TopBatsmen;

-- View upcoming matches
SELECT * FROM Matchh WHERE status = 'Scheduled';

-- View booking details
SELECT b.*, f.name, t.seat_no, p.amount 
FROM Booking b
JOIN Fan f ON b.fan_id = f.fan_id
JOIN Ticket t ON b.ticket_id = t.ticket_id
JOIN Payment p ON b.booking_id = p.booking_id;
```