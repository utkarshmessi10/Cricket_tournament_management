import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { apiService } from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Reports = () => {
  const [tournamentRevenue, setTournamentRevenue] = useState([]);
  const [matchOccupancy, setMatchOccupancy] = useState([]);
  const [topPerformers, setTopPerformers] = useState([]);
  const [teamWinRatios, setTeamWinRatios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadReportsData();
  }, []);

  const loadReportsData = async () => {
    try {
      const [
        revenueRes,
        occupancyRes,
        performersRes,
        ratiosRes
      ] = await Promise.all([
        apiService.getTournamentRevenue(),
        apiService.getMatchOccupancy(),
        apiService.getTopPerformers(),
        apiService.getTeamWinRatios()
      ]);

      setTournamentRevenue(revenueRes.data);
      setMatchOccupancy(occupancyRes.data);
      setTopPerformers(performersRes.data);
      setTeamWinRatios(ratiosRes.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load reports data');
      setLoading(false);
    }
  };

  const revenueChartData = {
    labels: tournamentRevenue.map(item => item.tournament_name),
    datasets: [
      {
        label: 'Revenue (₹)',
        data: tournamentRevenue.map(item => item.total_revenue),
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
        borderColor: 'rgba(53, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  const winRatioChartData = {
    labels: teamWinRatios.map(team => team.team_name),
    datasets: [
      {
        label: 'Win Percentage (%)',
        data: teamWinRatios.map(team => team.win_percentage),
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  if (loading) return <Typography>Loading reports...</Typography>;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Reports & Analytics
      </Typography>

      <Grid container spacing={3}>
        {/* Tournament Revenue Chart */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Tournament Revenue
            </Typography>
            {tournamentRevenue.length > 0 ? (
              <Bar data={revenueChartData} options={chartOptions} />
            ) : (
              <Typography color="textSecondary">No revenue data available</Typography>
            )}
          </Paper>
        </Grid>

        {/* Team Win Ratios Chart */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Team Win Ratios
            </Typography>
            {teamWinRatios.length > 0 ? (
              <Bar data={winRatioChartData} options={chartOptions} />
            ) : (
              <Typography color="textSecondary">No team data available</Typography>
            )}
          </Paper>
        </Grid>

        {/* Top Performers Table */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Top Performers
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Player</TableCell>
                    <TableCell align="right">Runs</TableCell>
                    <TableCell align="right">Wickets</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {topPerformers.map((player, index) => (
                    <TableRow key={index}>
                      <TableCell>{player.player_name}</TableCell>
                      <TableCell align="right">{player.total_runs}</TableCell>
                      <TableCell align="right">{player.total_wickets}</TableCell>
                    </TableRow>
                  ))}
                  {topPerformers.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={3} align="center">
                        No performance data available
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Match Occupancy Table */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Match Occupancy
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Venue</TableCell>
                    <TableCell align="right">Booked</TableCell>
                    <TableCell align="right">Total</TableCell>
                    <TableCell align="right">Occupancy %</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {matchOccupancy.map((match, index) => (
                    <TableRow key={index}>
                      <TableCell>{match.venue}</TableCell>
                      <TableCell align="right">{match.booked_tickets}</TableCell>
                      <TableCell align="right">{match.total_tickets}</TableCell>
                      <TableCell align="right">{match.occupancy_percent}%</TableCell>
                    </TableRow>
                  ))}
                  {matchOccupancy.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} align="center">
                        No occupancy data available
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Reports;