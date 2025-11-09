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
  IconButton
} from '@mui/material';
import { Add, Edit, Delete, EmojiEvents } from '@mui/icons-material';
import { apiService } from '../services/api';

const Teams = () => {
  const [teams, setTeams] = useState([]);
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);
  const [formData, setFormData] = useState({
    team_name: '',
    coach_name: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [teamsRes, standingsRes] = await Promise.all([
        apiService.getTeams(),
        apiService.getTeamStandings()
      ]);
      setTeams(teamsRes.data);
      setStandings(standingsRes.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load teams');
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      if (editingTeam) {
        await apiService.updateTeam(editingTeam.team_id, formData);
      } else {
        await apiService.createTeam(formData);
      }
      handleClose();
      loadData();
    } catch (err) {
      setError('Failed to save team');
    }
  };

  const handleDelete = async (teamId) => {
    if (window.confirm('Are you sure you want to delete this team?')) {
      try {
        await apiService.deleteTeam(teamId);
        loadData();
      } catch (err) {
        setError('Failed to delete team');
      }
    }
  };

  const handleEdit = (team) => {
    setEditingTeam(team);
    setFormData({
      team_name: team.team_name,
      coach_name: team.coach_name
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingTeam(null);
    setFormData({ team_name: '', coach_name: '' });
  };

  if (loading) return <Typography>Loading...</Typography>;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Teams</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpen(true)}
        >
          Add Team
        </Button>
      </Box>

      {/* Teams Table */}
      <TableContainer component={Paper} sx={{ mb: 4 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Team Name</TableCell>
              <TableCell>Coach</TableCell>
              <TableCell>Wins</TableCell>
              <TableCell>Losses</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {teams.map((team) => (
              <TableRow key={team.team_id}>
                <TableCell>
                  <Box display="flex" alignItems="center">
                    <EmojiEvents sx={{ mr: 1, color: 'gold' }} />
                    {team.team_name}
                  </Box>
                </TableCell>
                <TableCell>{team.coach_name || 'N/A'}</TableCell>
                <TableCell>
                  <Chip label={team.total_wins} color="success" />
                </TableCell>
                <TableCell>
                  <Chip label={team.total_losses} color="error" />
                </TableCell>
                <TableCell>
                  <IconButton onClick={() => handleEdit(team)}>
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(team.team_id)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Standings */}
      <Typography variant="h5" gutterBottom>
        Tournament Standings
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Rank</TableCell>
              <TableCell>Team</TableCell>
              <TableCell>Matches Played</TableCell>
              <TableCell>Wins</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {standings.map((team, index) => (
              <TableRow key={index}>
                <TableCell>
                  <Typography variant="h6">#{index + 1}</Typography>
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center">
                    {index < 3 && <EmojiEvents sx={{ mr: 1, color: index === 0 ? 'gold' : index === 1 ? 'silver' : '#CD7F32' }} />}
                    {team.team_name}
                  </Box>
                </TableCell>
                <TableCell>{team.matches_played}</TableCell>
                <TableCell>
                  <Chip label={team.wins} color="success" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingTeam ? 'Edit Team' : 'Add New Team'}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Team Name"
            fullWidth
            variant="outlined"
            value={formData.team_name}
            onChange={(e) => setFormData({ ...formData, team_name: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Coach Name"
            fullWidth
            variant="outlined"
            value={formData.coach_name}
            onChange={(e) => setFormData({ ...formData, coach_name: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingTeam ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Teams;