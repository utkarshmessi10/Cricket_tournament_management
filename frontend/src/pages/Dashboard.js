import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  Alert,
  Chip
} from '@mui/material';
import {
  Sports,
  Group,
  Event,
  Stadium,
  TrendingUp
} from '@mui/icons-material';
import { apiService } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    teams: 0,
    players: 0,
    matches: 0,
    venues: 0
  });
  const [upcomingMatches, setUpcomingMatches] = useState([]);
  const [topBatsmen, setTopBatsmen] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [
        teamsRes,
        playersRes,
        matchesRes,
        venuesRes,
        upcomingRes,
        batsmenRes
      ] = await Promise.all([
        apiService.getTeams(),
        apiService.getPlayers(),
        apiService.getMatches(),
        apiService.getVenues(),
        apiService.getUpcomingMatches(),
        apiService.getTopBatsmen()
      ]);

      setStats({
        teams: teamsRes.data.length,
        players: playersRes.data.length,
        matches: matchesRes.data.length,
        venues: venuesRes.data.length
      });

      setUpcomingMatches(upcomingRes.data.slice(0, 5));
      setTopBatsmen(batsmenRes.data.slice(0, 5));
      setLoading(false);
    } catch (err) {
      setError('Failed to load dashboard data');
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, color }) => (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography color="textSecondary" gutterBottom variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" component="h2">
              {value}
            </Typography>
          </Box>
          <Box sx={{ color }}>
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <Typography>Loading dashboard...</Typography>
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Teams"
            value={stats.teams}
            icon={<Group fontSize="large" />}
            color="primary.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Players"
            value={stats.players}
            icon={<Sports fontSize="large" />}
            color="secondary.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Matches"
            value={stats.matches}
            icon={<Event fontSize="large" />}
            color="success.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Venues"
            value={stats.venues}
            icon={<Stadium fontSize="large" />}
            color="warning.main"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Upcoming Matches */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Upcoming Matches
            </Typography>
            {upcomingMatches.length === 0 ? (
              <Typography color="textSecondary">
                No upcoming matches scheduled
              </Typography>
            ) : (
              upcomingMatches.map((match) => (
                <Box key={match.match_id} sx={{ mb: 2, p: 2, border: 1, borderColor: 'grey.300', borderRadius: 1 }}>
                  <Typography variant="subtitle1">
                    {match.team1_name} vs {match.team2_name}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {new Date(match.match_date).toLocaleDateString()} at {match.start_time}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {match.venue_name}, {match.venue_city}
                  </Typography>
                  <Chip 
                    label={match.status} 
                    color="primary" 
                    size="small" 
                    sx={{ mt: 1 }}
                  />
                </Box>
              ))
            )}
          </Paper>
        </Grid>

        {/* Top Batsmen */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Top Batsmen
            </Typography>
            {topBatsmen.length === 0 ? (
              <Typography color="textSecondary">
                No batting statistics available
              </Typography>
            ) : (
              topBatsmen.map((player, index) => (
                <Box key={index} sx={{ mb: 2, p: 2, border: 1, borderColor: 'grey.300', borderRadius: 1 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="subtitle1">
                      {player.player_name}
                    </Typography>
                    <Box display="flex" alignItems="center">
                      <TrendingUp color="success" />
                      <Typography variant="h6" sx={{ ml: 1 }}>
                        {player.total_runs}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              ))
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;