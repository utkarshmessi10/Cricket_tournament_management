import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Chip,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material';
import { Add, EmojiEvents, Flag, Edit } from '@mui/icons-material';
import { apiService } from '../services/api';

const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [teams, setTeams] = useState([]);
  const [venues, setVenues] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);
  const [resultOpen, setResultOpen] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [formData, setFormData] = useState({
    tournament_id: '',
    team1_id: '',
    team2_id: '',
    venue_id: '',
    match_date: '',
    start_time: ''
  });
  const [resultData, setResultData] = useState({
    winner_team_id: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [matchesRes, teamsRes, venuesRes, tournamentsRes] = await Promise.all([
        apiService.getMatches(),
        apiService.getTeams(),
        apiService.getVenues(),
        apiService.getTournaments()
      ]);
      setMatches(matchesRes.data);
      setTeams(teamsRes.data);
      setVenues(venuesRes.data);
      setTournaments(tournamentsRes.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load matches');
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      await apiService.createMatch(formData);
      handleClose();
      loadData();
    } catch (err) {
      setError('Failed to schedule match');
    }
  };

  const handleResultSubmit = async () => {
    try {
      await apiService.updateMatchResult(selectedMatch.match_id, resultData);
      handleResultClose();
      loadData();
    } catch (err) {
      setError('Failed to update match result');
    }
  };

  const handleClose = () => {
    setOpen(false);
    setFormData({
      tournament_id: '',
      team1_id: '',
      team2_id: '',
      venue_id: '',
      match_date: '',
      start_time: ''
    });
  };

  const handleResultClose = () => {
    setResultOpen(false);
    setSelectedMatch(null);
    setResultData({ winner_team_id: '' });
  };

  const handleRecordResult = (match) => {
    setSelectedMatch(match);
    setResultOpen(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Scheduled': return 'primary';
      case 'Completed': return 'success';
      case 'Cancelled': return 'error';
      default: return 'default';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatTime = (timeString) => {
    return timeString ? timeString.substring(0, 5) : '';
  };

  if (loading) return <Typography>Loading...</Typography>;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Matches</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpen(true)}
        >
          Schedule Match
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Teams</TableCell>
              <TableCell>Date & Time</TableCell>
              <TableCell>Venue</TableCell>
              <TableCell>Tournament</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Winner</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {matches.map((match) => (
              <TableRow key={match.match_id}>
                <TableCell>
                  <Box display="flex" alignItems="center">
                    <EmojiEvents sx={{ mr: 1, color: 'gold' }} />
                    <Typography variant="body2">
                      <strong>{match.team1_name}</strong> vs <strong>{match.team2_name}</strong>
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {formatDate(match.match_date)}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    {formatTime(match.start_time)}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {match.venue_name}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    {match.venue_city}
                  </Typography>
                </TableCell>
                <TableCell>{match.tournament_name}</TableCell>
                <TableCell>
                  <Chip 
                    label={match.status} 
                    color={getStatusColor(match.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  {match.winner_name ? (
                    <Box display="flex" alignItems="center">
                      <Flag sx={{ mr: 1, color: 'success.main' }} />
                      {match.winner_name}
                    </Box>
                  ) : (
                    '-'
                  )}
                </TableCell>
                <TableCell>
                  {match.status === 'Scheduled' && (
                    <IconButton 
                      onClick={() => handleRecordResult(match)}
                      color="primary"
                    >
                      <Edit />
                    </IconButton>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Schedule Match Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Schedule New Match</DialogTitle>
        <DialogContent>
          <FormControl fullWidth sx={{ mb: 2, mt: 1 }}>
            <InputLabel>Tournament</InputLabel>
            <Select
              value={formData.tournament_id}
              onChange={(e) => setFormData({ ...formData, tournament_id: e.target.value })}
            >
              {tournaments.map((tournament) => (
                <MenuItem key={tournament.tournament_id} value={tournament.tournament_id}>
                  {tournament.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Team 1</InputLabel>
            <Select
              value={formData.team1_id}
              onChange={(e) => setFormData({ ...formData, team1_id: e.target.value })}
            >
              {teams.map((team) => (
                <MenuItem key={team.team_id} value={team.team_id}>
                  {team.team_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Team 2</InputLabel>
            <Select
              value={formData.team2_id}
              onChange={(e) => setFormData({ ...formData, team2_id: e.target.value })}
            >
              {teams.filter(team => team.team_id !== formData.team1_id).map((team) => (
                <MenuItem key={team.team_id} value={team.team_id}>
                  {team.team_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Venue</InputLabel>
            <Select
              value={formData.venue_id}
              onChange={(e) => setFormData({ ...formData, venue_id: e.target.value })}
            >
              {venues.map((venue) => (
                <MenuItem key={venue.venue_id} value={venue.venue_id}>
                  {venue.name} - {venue.city}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            margin="dense"
            label="Match Date"
            type="date"
            fullWidth
            variant="outlined"
            value={formData.match_date}
            onChange={(e) => setFormData({ ...formData, match_date: e.target.value })}
            sx={{ mb: 2 }}
            InputLabelProps={{ shrink: true }}
          />

          <TextField
            margin="dense"
            label="Start Time"
            type="time"
            fullWidth
            variant="outlined"
            value={formData.start_time}
            onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            Schedule Match
          </Button>
        </DialogActions>
      </Dialog>

      {/* Record Result Dialog */}
      <Dialog open={resultOpen} onClose={handleResultClose} maxWidth="sm" fullWidth>
        <DialogTitle>Record Match Result</DialogTitle>
        <DialogContent>
          {selectedMatch && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6">
                {selectedMatch.team1_name} vs {selectedMatch.team2_name}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {formatDate(selectedMatch.match_date)} at {formatTime(selectedMatch.start_time)}
              </Typography>
            </Box>
          )}
          
          <FormControl fullWidth>
            <InputLabel>Winner</InputLabel>
            <Select
              value={resultData.winner_team_id}
              onChange={(e) => setResultData({ winner_team_id: e.target.value })}
            >
              {selectedMatch && [
                { id: selectedMatch.team1_id, name: selectedMatch.team1_name },
                { id: selectedMatch.team2_id, name: selectedMatch.team2_name }
              ].map((team) => (
                <MenuItem key={team.id} value={team.id}>
                  {team.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleResultClose}>Cancel</Button>
          <Button onClick={handleResultSubmit} variant="contained">
            Record Result
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Matches;