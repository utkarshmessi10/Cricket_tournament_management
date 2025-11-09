// Complete JavaScript functions for Cricket Management System

// Load Matches
async function loadMatches() {
    try {
        showLoading();
        const matches = await apiCall('/matches');
        currentData.matches = matches;
        
        let html = `
            <div class="table-custom">
                <table class="table table-hover mb-0">
                    <thead>
                        <tr>
                            <th>Match ID</th>
                            <th>Teams</th>
                            <th>Date</th>
                            <th>Venue</th>
                            <th>Result</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        
        matches.forEach(match => {
            const statusColors = {
                'Scheduled': 'primary',
                'In Progress': 'warning',
                'Completed': 'success',
                'Cancelled': 'danger'
            };
            
            html += `
                <tr>
                    <td><strong>#${match.match_id}</strong></td>
                    <td>${match.team1_name} vs ${match.team2_name}</td>
                    <td>${new Date(match.match_date).toLocaleDateString()}</td>
                    <td>${match.venue_name}</td>
                    <td>${match.winner_team_name ? `Winner: ${match.winner_team_name}` : 'TBD'}</td>
                    <td><span class="badge bg-${statusColors[match.status] || 'secondary'}">${match.status}</span></td>
                    <td>
                        <button class="btn btn-warning-custom btn-sm me-1" onclick="editMatch(${match.match_id})">
                            <i class="bi bi-pencil"></i> Edit
                        </button>
                        <button class="btn btn-danger-custom btn-sm" onclick="deleteMatch(${match.match_id})">
                            <i class="bi bi-trash"></i> Delete
                        </button>
                    </td>
                </tr>
            `;
        });
        
        html += `
                    </tbody>
                </table>
            </div>
        `;
        
        document.getElementById('matchesTable').innerHTML = html;
        hideLoading();
    } catch (error) {
        hideLoading();
        handleError(error, 'loading matches');
    }
}

// Load Venues
async function loadVenues() {
    try {
        showLoading();
        const venues = await apiCall('/venues');
        currentData.venues = venues;
        
        let html = `
            <div class="table-custom">
                <table class="table table-hover mb-0">
                    <thead>
                        <tr>
                            <th>Venue Name</th>
                            <th>Location</th>
                            <th>Capacity</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        
        venues.forEach(venue => {
            html += `
                <tr>
                    <td><strong>${venue.venue_name}</strong></td>
                    <td>${venue.location}</td>
                    <td><span class="badge bg-info">${venue.capacity.toLocaleString()}</span></td>
                    <td>
                        <button class="btn btn-warning-custom btn-sm me-1" onclick="editVenue(${venue.venue_id})">
                            <i class="bi bi-pencil"></i> Edit
                        </button>
                        <button class="btn btn-danger-custom btn-sm" onclick="deleteVenue(${venue.venue_id})">
                            <i class="bi bi-trash"></i> Delete
                        </button>
                    </td>
                </tr>
            `;
        });
        
        html += `
                    </tbody>
                </table>
            </div>
        `;
        
        document.getElementById('venuesTable').innerHTML = html;
        hideLoading();
    } catch (error) {
        hideLoading();
        handleError(error, 'loading venues');
    }
}

// Load Bookings
async function loadBookings() {
    try {
        showLoading();
        const bookings = await apiCall('/bookings');
        currentData.bookings = bookings;
        
        let html = `
            <div class="table-custom">
                <table class="table table-hover mb-0">
                    <thead>
                        <tr>
                            <th>Booking ID</th>
                            <th>Match</th>
                            <th>Fan</th>
                            <th>Seats</th>
                            <th>Total Amount</th>
                            <th>Booking Date</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        
        bookings.forEach(booking => {
            html += `
                <tr>
                    <td><strong>#${booking.booking_id}</strong></td>
                    <td>${booking.team1_name} vs ${booking.team2_name}</td>
                    <td>${booking.fan_name}</td>
                    <td><span class="badge bg-primary">${booking.number_of_seats}</span></td>
                    <td><strong>$${booking.total_amount}</strong></td>
                    <td>${new Date(booking.booking_date).toLocaleDateString()}</td>
                </tr>
            `;
        });
        
        html += `
                    </tbody>
                </table>
            </div>
        `;
        
        document.getElementById('bookingsTable').innerHTML = html;
        hideLoading();
    } catch (error) {
        hideLoading();
        handleError(error, 'loading bookings');
    }
}

// Load Reports
async function loadReports() {
    try {
        showLoading();
        const reports = await apiCall('/reports');
        currentData.reports = reports;
        
        let html = `
            <div class="row g-4">
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header bg-primary text-white">
                            <h5><i class="bi bi-trophy-fill me-2"></i>Top Teams</h5>
                        </div>
                        <div class="card-body">
                            <canvas id="teamsChart"></canvas>
                        </div>
                    </div>
                </div>
                
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header bg-success text-white">
                            <h5><i class="bi bi-person-star me-2"></i>Top Players</h5>
                        </div>
                        <div class="card-body">
                            <canvas id="playersChart"></canvas>
                        </div>
                    </div>
                </div>
                
                <div class="col-12">
                    <div class="card">
                        <div class="card-header bg-warning text-white">
                            <h5><i class="bi bi-graph-up-arrow me-2"></i>Tournament Statistics</h5>
                        </div>
                        <div class="card-body">
                            <div class="row text-center">
                                <div class="col-md-3">
                                    <h3 class="text-primary">${reports.totalTeams || 0}</h3>
                                    <p class="text-muted">Total Teams</p>
                                </div>
                                <div class="col-md-3">
                                    <h3 class="text-success">${reports.totalPlayers || 0}</h3>
                                    <p class="text-muted">Total Players</p>
                                </div>
                                <div class="col-md-3">
                                    <h3 class="text-warning">${reports.totalMatches || 0}</h3>
                                    <p class="text-muted">Total Matches</p>
                                </div>
                                <div class="col-md-3">
                                    <h3 class="text-info">${reports.totalVenues || 0}</h3>
                                    <p class="text-muted">Total Venues</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('reportsContent').innerHTML = html;
        
        // Create charts
        if (reports.topTeams) {
            createTeamsChart(reports.topTeams);
        }
        if (reports.topPlayers) {
            createPlayersChart(reports.topPlayers);
        }
        
        hideLoading();
    } catch (error) {
        hideLoading();
        handleError(error, 'loading reports');
    }
}

// Create Teams Chart
function createTeamsChart(topTeams) {
    const ctx = document.getElementById('teamsChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: topTeams.map(team => team.team_name),
            datasets: [{
                data: topTeams.map(team => team.total_wins),
                backgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Create Players Chart
function createPlayersChart(topPlayers) {
    const ctx = document.getElementById('playersChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: topPlayers.map(player => player.player_name),
            datasets: [{
                label: 'Total Runs',
                data: topPlayers.map(player => player.total_runs),
                backgroundColor: '#36A2EB'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Show Team Modal
function showTeamModal(teamId = null) {
    const isEdit = teamId !== null;
    const team = isEdit ? currentData.teams.find(t => t.team_id === teamId) : {};
    
    const modalHtml = `
        <div class="modal modal-custom fade" id="teamModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">
                            <i class="bi bi-people-fill me-2"></i>
                            ${isEdit ? 'Edit Team' : 'Add New Team'}
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="teamForm">
                            <div class="mb-3">
                                <label class="form-label">Team Name *</label>
                                <input type="text" class="form-control form-control-custom" 
                                       name="team_name" value="${team.team_name || ''}" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Coach Name</label>
                                <input type="text" class="form-control form-control-custom" 
                                       name="coach_name" value="${team.coach_name || ''}">
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-success-custom btn-custom" 
                                onclick="saveTeam(${isEdit ? teamId : null})">
                            <i class="bi bi-check-circle me-1"></i>
                            ${isEdit ? 'Update' : 'Save'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('modalContainer').innerHTML = modalHtml;
    new bootstrap.Modal(document.getElementById('teamModal')).show();
}

// Save Team
async function saveTeam(teamId = null) {
    try {
        const form = document.getElementById('teamForm');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        if (teamId) {
            await apiCall(`/teams/${teamId}`, 'PUT', data);
            showAlert('Team updated successfully!');
        } else {
            await apiCall('/teams', 'POST', data);
            showAlert('Team added successfully!');
        }
        
        bootstrap.Modal.getInstance(document.getElementById('teamModal')).hide();
        loadTeams();
    } catch (error) {
        handleError(error, 'saving team');
    }
}

// Edit Team
function editTeam(teamId) {
    showTeamModal(teamId);
}

// Delete Team
async function deleteTeam(teamId) {
    if (confirm('Are you sure you want to delete this team?')) {
        try {
            await apiCall(`/teams/${teamId}`, 'DELETE');
            showAlert('Team deleted successfully!');
            loadTeams();
        } catch (error) {
            handleError(error, 'deleting team');
        }
    }
}

// Show Player Modal
function showPlayerModal(playerId = null) {
    const isEdit = playerId !== null;
    const player = isEdit ? currentData.players.find(p => p.player_id === playerId) : {};
    
    // Load teams for dropdown
    apiCall('/teams').then(teams => {
        const modalHtml = `
            <div class="modal modal-custom fade" id="playerModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">
                                <i class="bi bi-person-badge-fill me-2"></i>
                                ${isEdit ? 'Edit Player' : 'Add New Player'}
                            </h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form id="playerForm">
                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Player Name *</label>
                                        <input type="text" class="form-control form-control-custom" 
                                               name="player_name" value="${player.player_name || ''}" required>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Age *</label>
                                        <input type="number" class="form-control form-control-custom" 
                                               name="age" value="${player.age || ''}" required min="16" max="50">
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Role *</label>
                                        <select class="form-control form-control-custom" name="role" required>
                                            <option value="">Select Role</option>
                                            <option value="Batsman" ${player.role === 'Batsman' ? 'selected' : ''}>Batsman</option>
                                            <option value="Bowler" ${player.role === 'Bowler' ? 'selected' : ''}>Bowler</option>
                                            <option value="All-Rounder" ${player.role === 'All-Rounder' ? 'selected' : ''}>All-Rounder</option>
                                            <option value="Wicket-Keeper" ${player.role === 'Wicket-Keeper' ? 'selected' : ''}>Wicket-Keeper</option>
                                        </select>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Team</label>
                                        <select class="form-control form-control-custom" name="team_id">
                                            <option value="">Select Team</option>
                                            ${teams.map(team => `
                                                <option value="${team.team_id}" ${player.team_id === team.team_id ? 'selected' : ''}>
                                                    ${team.team_name}
                                                </option>
                                            `).join('')}
                                        </select>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                            <button type="button" class="btn btn-success-custom btn-custom" 
                                    onclick="savePlayer(${isEdit ? playerId : null})">
                                <i class="bi bi-check-circle me-1"></i>
                                ${isEdit ? 'Update' : 'Save'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('modalContainer').innerHTML = modalHtml;
        new bootstrap.Modal(document.getElementById('playerModal')).show();
    });
}

// Save Player
async function savePlayer(playerId = null) {
    try {
        const form = document.getElementById('playerForm');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Convert empty team_id to null
        if (!data.team_id) {
            data.team_id = null;
        }
        
        if (playerId) {
            await apiCall(`/players/${playerId}`, 'PUT', data);
            showAlert('Player updated successfully!');
        } else {
            await apiCall('/players', 'POST', data);
            showAlert('Player added successfully!');
        }
        
        bootstrap.Modal.getInstance(document.getElementById('playerModal')).hide();
        loadPlayers();
    } catch (error) {
        handleError(error, 'saving player');
    }
}

// Edit Player
function editPlayer(playerId) {
    showPlayerModal(playerId);
}

// Delete Player
async function deletePlayer(playerId) {
    if (confirm('Are you sure you want to delete this player?')) {
        try {
            await apiCall(`/players/${playerId}`, 'DELETE');
            showAlert('Player deleted successfully!');
            loadPlayers();
        } catch (error) {
            handleError(error, 'deleting player');
        }
    }
}

// Show Match Modal
function showMatchModal(matchId = null) {
    const isEdit = matchId !== null;
    const match = isEdit ? currentData.matches.find(m => m.match_id === matchId) : {};
    
    // Load teams and venues for dropdowns
    Promise.all([
        apiCall('/teams'),
        apiCall('/venues')
    ]).then(([teams, venues]) => {
        const modalHtml = `
            <div class="modal modal-custom fade" id="matchModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">
                                <i class="bi bi-calendar-event-fill me-2"></i>
                                ${isEdit ? 'Edit Match' : 'Schedule New Match'}
                            </h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form id="matchForm">
                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Team 1 *</label>
                                        <select class="form-control form-control-custom" name="team1_id" required>
                                            <option value="">Select Team 1</option>
                                            ${teams.map(team => `
                                                <option value="${team.team_id}" ${match.team1_id === team.team_id ? 'selected' : ''}>
                                                    ${team.team_name}
                                                </option>
                                            `).join('')}
                                        </select>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Team 2 *</label>
                                        <select class="form-control form-control-custom" name="team2_id" required>
                                            <option value="">Select Team 2</option>
                                            ${teams.map(team => `
                                                <option value="${team.team_id}" ${match.team2_id === team.team_id ? 'selected' : ''}>
                                                    ${team.team_name}
                                                </option>
                                            `).join('')}
                                        </select>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Match Date *</label>
                                        <input type="datetime-local" class="form-control form-control-custom" 
                                               name="match_date" value="${match.match_date ? new Date(match.match_date).toISOString().slice(0, 16) : ''}" required>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Venue *</label>
                                        <select class="form-control form-control-custom" name="venue_id" required>
                                            <option value="">Select Venue</option>
                                            ${venues.map(venue => `
                                                <option value="${venue.venue_id}" ${match.venue_id === venue.venue_id ? 'selected' : ''}>
                                                    ${venue.venue_name}
                                                </option>
                                            `).join('')}
                                        </select>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Status</label>
                                        <select class="form-control form-control-custom" name="status">
                                            <option value="Scheduled" ${match.status === 'Scheduled' ? 'selected' : ''}>Scheduled</option>
                                            <option value="In Progress" ${match.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                                            <option value="Completed" ${match.status === 'Completed' ? 'selected' : ''}>Completed</option>
                                            <option value="Cancelled" ${match.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                                        </select>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Winner Team</label>
                                        <select class="form-control form-control-custom" name="winner_team_id">
                                            <option value="">No Winner Yet</option>
                                            ${teams.map(team => `
                                                <option value="${team.team_id}" ${match.winner_team_id === team.team_id ? 'selected' : ''}>
                                                    ${team.team_name}
                                                </option>
                                            `).join('')}
                                        </select>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                            <button type="button" class="btn btn-success-custom btn-custom" 
                                    onclick="saveMatch(${isEdit ? matchId : null})">
                                <i class="bi bi-check-circle me-1"></i>
                                ${isEdit ? 'Update' : 'Save'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.getElementById('modalContainer').innerHTML = modalHtml;
        new bootstrap.Modal(document.getElementById('matchModal')).show();
    });
}

// Save Match
async function saveMatch(matchId = null) {
    try {
        const form = document.getElementById('matchForm');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Convert empty winner_team_id to null
        if (!data.winner_team_id) {
            data.winner_team_id = null;
        }
        
        if (matchId) {
            await apiCall(`/matches/${matchId}`, 'PUT', data);
            showAlert('Match updated successfully!');
        } else {
            await apiCall('/matches', 'POST', data);
            showAlert('Match scheduled successfully!');
        }
        
        bootstrap.Modal.getInstance(document.getElementById('matchModal')).hide();
        loadMatches();
    } catch (error) {
        handleError(error, 'saving match');
    }
}

// Edit Match
function editMatch(matchId) {
    showMatchModal(matchId);
}

// Delete Match
async function deleteMatch(matchId) {
    if (confirm('Are you sure you want to delete this match?')) {
        try {
            await apiCall(`/matches/${matchId}`, 'DELETE');
            showAlert('Match deleted successfully!');
            loadMatches();
        } catch (error) {
            handleError(error, 'deleting match');
        }
    }
}

// Show Venue Modal
function showVenueModal(venueId = null) {
    const isEdit = venueId !== null;
    const venue = isEdit ? currentData.venues.find(v => v.venue_id === venueId) : {};
    
    const modalHtml = `
        <div class="modal modal-custom fade" id="venueModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">
                            <i class="bi bi-geo-alt-fill me-2"></i>
                            ${isEdit ? 'Edit Venue' : 'Add New Venue'}
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="venueForm">
                            <div class="mb-3">
                                <label class="form-label">Venue Name *</label>
                                <input type="text" class="form-control form-control-custom" 
                                       name="venue_name" value="${venue.venue_name || ''}" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Location *</label>
                                <input type="text" class="form-control form-control-custom" 
                                       name="location" value="${venue.location || ''}" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Capacity *</label>
                                <input type="number" class="form-control form-control-custom" 
                                       name="capacity" value="${venue.capacity || ''}" required min="1000" max="100000">
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-success-custom btn-custom" 
                                onclick="saveVenue(${isEdit ? venueId : null})">
                            <i class="bi bi-check-circle me-1"></i>
                            ${isEdit ? 'Update' : 'Save'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('modalContainer').innerHTML = modalHtml;
    new bootstrap.Modal(document.getElementById('venueModal')).show();
}

// Save Venue
async function saveVenue(venueId = null) {
    try {
        const form = document.getElementById('venueForm');
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        if (venueId) {
            await apiCall(`/venues/${venueId}`, 'PUT', data);
            showAlert('Venue updated successfully!');
        } else {
            await apiCall('/venues', 'POST', data);
            showAlert('Venue added successfully!');
        }
        
        bootstrap.Modal.getInstance(document.getElementById('venueModal')).hide();
        loadVenues();
    } catch (error) {
        handleError(error, 'saving venue');
    }
}

// Edit Venue
function editVenue(venueId) {
    showVenueModal(venueId);
}

// Delete Venue
async function deleteVenue(venueId) {
    if (confirm('Are you sure you want to delete this venue?')) {
        try {
            await apiCall(`/venues/${venueId}`, 'DELETE');
            showAlert('Venue deleted successfully!');
            loadVenues();
        } catch (error) {
            handleError(error, 'deleting venue');
        }
    }
}