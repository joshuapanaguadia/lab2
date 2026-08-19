document.addEventListener('DOMContentLoaded', function () {
  // Protect the page – redirect if not logged in
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'index.html';
    return;
  }

  const username = localStorage.getItem('user') || 'User';

  // Update UI
  updateGreeting(username);
  updateStatistics();
  populateActivityTable();
  setupLogout();

  // Show username in navbar
  const userDisplay = document.getElementById('userDisplay');
  if (userDisplay) {
    userDisplay.textContent = username;
  }
});

// Time-based greeting
function updateGreeting(username) {
  const greetingElement = document.getElementById('greeting');
  if (!greetingElement) return;

  const hour = new Date().getHours();
  let timeOfDay = '';

  if (hour >= 5 && hour < 12) {
    timeOfDay = 'Good Morning';
  } else if (hour >= 12 && hour < 17) {
    timeOfDay = 'Good Afternoon';
  } else if (hour >= 17 && hour < 21) {
    timeOfDay = 'Good Evening';
  } else {
    timeOfDay = 'Good Night';
  }

  greetingElement.textContent = `${timeOfDay}, ${username}!`;
}

// Update the 4 statistic cards (Fitness theme)
function updateStatistics() {
  const stats = [
    { title: 'Steps Today', value: '8,452', color: 'text-primary' },
    { title: 'Calories Burned', value: '624 kcal', color: 'text-success' },
    { title: 'Workouts', value: '5', color: 'text-info' },
    { title: 'Heart Rate', value: '72 bpm', color: 'text-warning' }
  ];

  stats.forEach((stat, index) => {
    const titleEl = document.getElementById(`stat${index + 1}-title`);
    const valueEl = document.getElementById(`stat${index + 1}-value`);

    if (titleEl) titleEl.textContent = stat.title;
    if (valueEl) {
      valueEl.textContent = stat.value;
      valueEl.className = `card-text fw-bold ${stat.color}`;
    }
  });
}

// Fill the Recent Activity table (Fitness theme)
function populateActivityTable() {
  const tableBody = document.getElementById('activityTableBody');
  if (!tableBody) return;

  const activities = [
    { date: '2026-08-20 06:30', activity: 'Morning run completed – 5.2 km', status: 'success' },
    { date: '2026-08-20 08:15', activity: 'Breakfast logged – 420 kcal', status: 'info' },
    { date: '2026-08-20 12:40', activity: 'Strength training session finished', status: 'success' },
    { date: '2026-08-20 15:20', activity: 'Hydration goal reached (2.5 L)', status: 'success' },
    { date: '2026-08-20 18:05', activity: 'Evening walk – 3,200 steps', status: 'info' },
    { date: '2026-08-19 21:00', activity: 'Sleep tracking started', status: 'warning' }
  ];

  tableBody.innerHTML = '';

  activities.forEach(activity => {
    let badgeClass = 'bg-secondary';
    if (activity.status === 'success') badgeClass = 'bg-success';
    else if (activity.status === 'warning') badgeClass = 'bg-warning text-dark';
    else if (activity.status === 'danger') badgeClass = 'bg-danger';
    else if (activity.status === 'info') badgeClass = 'bg-info text-dark';

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${activity.date}</td>
      <td>${activity.activity}</td>
      <td><span class="badge ${badgeClass}">${activity.status}</span></td>
    `;
    tableBody.appendChild(row);
  });
}

// Logout functionality
function setupLogout() {
  const logoutBtn = document.getElementById('logoutBtn');
  const logoutLink = document.getElementById('logoutLink');

  function performLogout(e) {
    if (e) e.preventDefault();
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
  }

  if (logoutBtn) logoutBtn.addEventListener('click', performLogout);
  if (logoutLink) logoutLink.addEventListener('click', performLogout);
}
