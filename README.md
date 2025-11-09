# 🏏 Cricket Tournament Management System

A professional full-stack web application for managing cricket tournaments with modern UI/UX and comprehensive functionality.

![Cricket Management System](https://img.shields.io/badge/Node.js-v24.11.0-green)
![Express.js](https://img.shields.io/badge/Express.js-4.21.1-blue)
![MySQL](https://img.shields.io/badge/MySQL-Database-orange)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.0-purple)

## 🚀 Features

- ✅ **Team Management** - Create, edit, and delete teams with coach information
- ✅ **Player Management** - Comprehensive player profiles with roles and statistics
- ✅ **Match Scheduling** - Schedule and manage matches with venue assignments
- ✅ **Venue Management** - Manage cricket stadiums and their capacities
- ✅ **Booking System** - Track ticket bookings and fan information
- ✅ **Reports & Analytics** - Interactive charts and tournament statistics
- ✅ **Real-time Database** - Live connection monitoring and health checks
- ✅ **Responsive Design** - Modern UI that works on all devices

## 🛠️ Tech Stack

### Backend
- **Node.js** (v24.11.0) - JavaScript runtime
- **Express.js** (^4.21.1) - Web framework
- **MySQL** - Database management system
- **mysql2** (^3.11.3) - MySQL driver with Promise support

### Frontend
- **HTML5/CSS3** - Modern web standards
- **Bootstrap 5.3.0** - Responsive CSS framework
- **Vanilla JavaScript (ES6+)** - Core frontend logic
- **Chart.js** - Data visualization
- **Bootstrap Icons** - Icon library

### Middleware & Utilities
- **CORS** - Cross-Origin Resource Sharing
- **Body-Parser** - Request parsing
- **dotenv** - Environment configuration

## 📁 Project Structure

```
cricket-app/
├── backend/
│   ├── server.js                 # Main server file
│   ├── database.js               # Database connection pool
│   ├── .env                      # Environment variables
│   ├── package.json              # Node.js dependencies
│   └── routes/                   # API endpoints
│       ├── teams.js              # Team management
│       ├── players.js            # Player management
│       ├── matches.js            # Match management
│       ├── venues.js             # Venue management
│       ├── bookings.js           # Booking management
│       └── reports.js            # Analytics
├── advanced-frontend.html        # Main web interface
├── js-functions.js               # Frontend JavaScript
├── TECHNICAL_DOCUMENTATION.md    # Technical documentation
└── README.md                     # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/cricket-tournament-management.git
   cd cricket-tournament-management
   ```

2. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Database Setup**
   - Create a MySQL database named `dbcricket`
   - Import your cricket database schema
   - Update database credentials in `.env` file

4. **Environment Configuration**
   Create a `.env` file in the `backend` directory:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=dbcricket
   PORT=5000
   NODE_ENV=development
   ```

5. **Start the server**
   ```bash
   node server.js
   ```

6. **Access the application**
   Open your browser and navigate to `http://localhost:5000`

## API Endpoints

### Teams
- `GET /api/teams` - Get all teams
- `POST /api/teams` - Create new team
- `PUT /api/teams/:id` - Update team
- `DELETE /api/teams/:id` - Delete team
- `GET /api/teams/standings/all` - Get team standings

### Players
- `GET /api/players` - Get all players
- `POST /api/players` - Create new player
- `PUT /api/players/:id` - Update player
- `DELETE /api/players/:id` - Delete player
- `GET /api/players/stats/top-batsmen` - Get top batsmen

### Matches
- `GET /api/matches` - Get all matches
- `POST /api/matches` - Schedule new match
- `PUT /api/matches/:id/result` - Update match result
- `GET /api/matches/upcoming/all` - Get upcoming matches

### Reports
- `GET /api/reports/revenue/tournament` - Tournament revenue
- `GET /api/reports/occupancy/match` - Match occupancy stats
- `GET /api/reports/performance/top-players` - Top performers
- `GET /api/reports/teams/win-ratios` - Team win ratios

## Features Overview

### Dashboard
- Quick overview with statistics
- Upcoming matches
- Top batsmen leaderboard

### Team Management
- Add/edit teams with coach information
- View team standings and win/loss records
- Track team performance

### Player Management
- Comprehensive player profiles
- Role-based categorization (Batsman, Bowler, All-Rounder, Wicket-Keeper)
- Statistics tracking (runs, wickets, matches played)

### Match System
- Schedule matches with tournament, teams, venue, and timing
- Record match results
- Track match status (Scheduled, Completed, Cancelled)

### Booking System
- View all ticket bookings
- Track payment status
- Seat management

### Reports & Analytics
- Revenue analysis with interactive charts
- Team performance metrics
- Player statistics
- Match occupancy reports

## Database Features

- **Triggers**: Automatic updates for player statistics and team wins
- **Stored Procedures**: Streamlined operations for match scheduling and bookings
- **Views**: Pre-computed data for quick reporting
- **Functions**: Custom calculations for win ratios and performance metrics

## Development

### Backend Structure
```
backend/
├── server.js          # Main server file
├── database.js        # Database connection
├── routes/            # API route handlers
│   ├── teams.js
│   ├── players.js
│   ├── matches.js
│   └── ...
└── .env              # Environment variables
```

### Frontend Structure
```
frontend/src/
├── App.js            # Main app component
├── pages/            # Page components
│   ├── Dashboard.js
│   ├── Teams.js
│   └── ...
├── services/         # API service
│   └── api.js
└── components/       # Reusable components
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the development team.