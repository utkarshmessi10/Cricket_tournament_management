import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
  Chip
} from '@mui/material';
import { ConfirmationNumber } from '@mui/icons-material';
import { apiService } from '../services/api';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const response = await apiService.getBookings();
      setBookings(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load bookings');
      setLoading(false);
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case 'Success': return 'success';
      case 'Pending': return 'warning';
      case 'Failed': return 'error';
      case 'Refunded': return 'info';
      default: return 'default';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) return <Typography>Loading...</Typography>;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Bookings
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Fan</TableCell>
              <TableCell>Match</TableCell>
              <TableCell>Seat</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Booking Date</TableCell>
              <TableCell>Payment Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking.booking_id}>
                <TableCell>
                  <Box>
                    <Typography variant="body2">
                      {booking.fan_name}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {booking.fan_email}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="body2">
                      {booking.team1_name} vs {booking.team2_name}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {formatDate(booking.match_date)} - {booking.venue_name}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center">
                    <ConfirmationNumber sx={{ mr: 1, color: 'primary.main' }} />
                    {booking.seat_no}
                  </Box>
                </TableCell>
                <TableCell>₹{booking.price}</TableCell>
                <TableCell>{formatDate(booking.booking_date)}</TableCell>
                <TableCell>
                  <Chip 
                    label={booking.payment_status || 'Pending'} 
                    color={getPaymentStatusColor(booking.payment_status)}
                    size="small"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Bookings;