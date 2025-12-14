// Basic JavaScript for interactions
console.log('Sports Scheduler loaded');

// Add any dynamic functionality here

function toggleMenu() {
  const menu = document.getElementById('menu');
  menu.classList.toggle('show');
}

function toggleSection(id) {
  const content = document.getElementById(id);
  if (content.style.display === 'none' || content.style.display === '') {
    content.style.display = 'block';
  } else {
    content.style.display = 'none';
  }
}

function showSessions() {
  const sessions = document.getElementById('sessions-content');
  if (sessions.style.display === 'none' || sessions.style.display === '') {
    sessions.style.display = 'block';
    sessions.scrollIntoView({ behavior: 'smooth' });
  } else {
    sessions.style.display = 'none';
  }
  // Close menu
  document.getElementById('menu').classList.remove('show');
}

function showProfile() {
  const profile = document.getElementById('profile-content');
  if (profile.style.display === 'none' || profile.style.display === '') {
    profile.style.display = 'block';
    profile.scrollIntoView({ behavior: 'smooth' });
  } else {
    profile.style.display = 'none';
  }
  // Close menu
  document.getElementById('menu').classList.remove('show');
}

function filterSessions() {
  const filter = document.getElementById('session-filter').value;
  const mySessions = document.querySelectorAll('.my-session');
  const availableSessions = document.querySelectorAll('.available-session');

  if (filter === 'all') {
    // Show all sessions
    mySessions.forEach(session => session.style.display = 'block');
    availableSessions.forEach(session => session.style.display = 'block');
  } else {
    // Show only my sessions
    mySessions.forEach(session => session.style.display = 'block');
    availableSessions.forEach(session => session.style.display = 'none');
  }
}

function addPlayer(teamId) {
  const teamContainer = document.getElementById(teamId);
  const playerSlot = document.createElement('div');
  playerSlot.className = 'player-slot';
  playerSlot.innerHTML = `
    <input type="text" name="${teamId === 'team-a-players' ? 'team_a_players' : 'team_b_players'}[]" placeholder="Player name" class="player-input">
    <button type="button" onclick="removePlayer(this)" class="remove-player">×</button>
  `;
  teamContainer.appendChild(playerSlot);
}

function removePlayer(button) {
  const playerSlot = button.parentElement;
  playerSlot.remove();
}