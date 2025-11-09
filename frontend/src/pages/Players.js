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
import { Add, Edit, Delete, Sports } from '@mui/icons-material';
import { apiService } from '../services/api';

const Players = () => {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState(null);
  const [formData, setFormData] = useState({
    player_name: '',
    age: '',
    role: '',
    team_id: ''
  });

  const roles = ['Batsman', 'Bowler', 'All-Rounder', 'Wicket-Keeper'];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [playersRes, teamsRes] = await Promise.all([
        apiService.getPlayers(),
        apiService.getTeams()
      ]);
      setPlayers(playersRes.data);
      setTeams(teamsRes.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load players');
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      if (editingPlayer) {
        await apiService.updatePlayer(editingPlayer.player_id, formData);
      } else {
        await apiService.createPlayer(formData);
      }
      handleClose();
      loadData();
    } catch (err) {
      setError('Failed to save player');
    }
  };

  const handleDelete = async (playerId) => {
    if (window.confirm('Are you sure you want to delete this player?')) {
      try {
        await apiService.deletePlayer(playerId);
        loadData();
      } catch (err) {
        setError('Failed to delete player');
      }
    }
  };

  const handleEdit = (player) => {
    setEditingPlayer(player);
    setFormData({
      player_name: player.player_name,
      age: player.age,
      role: player.role,
      team_id: player.team_id || ''
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingPlayer(null);
    setFormData({ player_name: '', age: '', role: '', team_id: '' });
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'Batsman': return 'primary';
      case 'Bowler': return 'secondary';
      case 'All-Rounder': return 'success';
      case 'Wicket-Keeper': return 'warning';
      default: return 'default';
    }
  };

  if (loading) return <Typography>Loading...</Typography>;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Players</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpen(true)}
        >
          Add Player
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Team</TableCell>
              <TableCell>Runs</TableCell>
              <TableCell>Wickets</TableCell>
              <TableCell>Matches</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {players.map((player) => (
              <TableRow key={player.player_id}>
                <TableCell>
                  <Box display="flex" alignItems="center">
                    <Sports sx={{ mr: 1, color: 'primary.main' }} />
                    {player.player_name}
                  </Box>
                </TableCell>
                <TableCell>{player.age}</TableCell>
                <TableCell>
                  <Chip 
                    label={player.role} 
                    color={getRoleColor(player.role)}
                    size="small"
                  />
                </TableCell>
                <TableCell>{player.team_name || 'No Team'}</TableCell>
                <TableCell>
                  <Chip label={player.total_runs} color="success" size="small" />
                </TableCell>
                <TableCell>
                  <Chip label={player.total_wickets} color="error" size="small" />
                </TableCell>
                <TableCell>{player.matches_played}</TableCell>
                <TableCell>
                  <IconButton onClick={() => handleEdit(player)}>
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(player.player_id)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingPlayer ? 'Edit Player' : 'Add New Player'}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Player Name"
            fullWidth
            variant="outlined"
            value={formData.player_name}
            onChange={(e) => setFormData({ ...formData, player_name: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Age"
            type="number"
            fullWidth
            variant="outlined"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            sx={{ mb: 2 }}
          />
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Role</InputLabel>
            <Select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            >
              {roles.map((role) => (
                <MenuItem key={role} value={role}>
                  {role}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Team</InputLabel>
            <Select
              value={formData.team_id}
              onChange={(e) => setFormData({ ...formData, team_id: e.target.value })}
            >
              <MenuItem value="">No Team</MenuItem>
              {teams.map((team) => (
                <MenuItem key={team.team_id} value={team.team_id}>
                  {team.team_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingPlayer ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Players;