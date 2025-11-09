import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// API service functions
export const apiService = {
  // Teams
  getTeams: () => api.get('/teams'),
  getTeam: (id) => api.get(`/teams/${id}`),
  createTeam: (data) => api.post('/teams', data),
  updateTeam: (id, data) => api.put(`/teams/${id}`, data),
  deleteTeam: (id) => api.delete(`/teams/${id}`),
  getTeamStandings: () => api.get('/teams/standings/all'),

  // Players
  getPlayers: () => api.get('/players'),
  getPlayer: (id) => api.get(`/players/${id}`),
  getPlayersByTeam: (teamId) => api.get(`/players/team/${teamId}`),
  createPlayer: (data) => api.post('/players', data),
  updatePlayer: (id, data) => api.put(`/players/${id}`, data),
  deletePlayer: (id) => api.delete(`/players/${id}`),
  getTopBatsmen: () => api.get('/players/stats/top-batsmen'),

  // Matches
  getMatches: () => api.get('/matches'),
  getMatch: (id) => api.get(`/matches/${id}`),
  createMatch: (data) => api.post('/matches', data),
  updateMatchResult: (id, data) => api.put(`/matches/${id}/result`, data),
  getUpcomingMatches: () => api.get('/matches/upcoming/all'),

  // Venues
  getVenues: () => api.get('/venues'),
  getVenue: (id) => api.get(`/venues/${id}`),
  createVenue: (data) => api.post('/venues', data),

  // Tournaments
  getTournaments: () => api.get('/tournaments'),
  getTournament: (id) => api.get(`/tournaments/${id}`),
  createTournament: (data) => api.post('/tournaments', data),

  // Fans
  getFans: () => api.get('/fans'),
  createFan: (data) => api.post('/fans', data),

  // Bookings
  getBookings: () => api.get('/bookings'),
  createBooking: (data) => api.post('/bookings', data),
  getAvailableTickets: (matchId) => api.get(`/bookings/tickets/match/${matchId}`),

  // Reports
  getTournamentRevenue: () => api.get('/reports/revenue/tournament'),
  getMatchRevenue: () => api.get('/reports/revenue/match'),
  getMatchOccupancy: () => api.get('/reports/occupancy/match'),
  getTopPerformers: () => api.get('/reports/performance/top-players'),
  getTeamWinRatios: () => api.get('/reports/teams/win-ratios'),

  // Health check
  getHealth: () => api.get('/health'),
};

export default api;