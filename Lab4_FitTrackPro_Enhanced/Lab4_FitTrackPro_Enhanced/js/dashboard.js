/* =====================================================
   Laboratory Exercise 4 - Dashboard Controller
   Advanced DOM manipulation, state-driven filtering,
   live search, charts, alerts, CSV export and simulation.
   ===================================================== */

let recentChanges = [];
let liveUpdateTimer = null;
const LIVE_UPDATE_INTERVAL = 10000; // 10 seconds for easy laboratory demonstration

const phpCurrency = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  maximumFractionDigits: 0
});

document.addEventListener('DOMContentLoaded', async () => {
  // Retain Laboratory 3 authentication behavior.
  if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'index.html';
    return;
  }

  const username = localStorage.getItem('user') || 'User';
  updateGreeting(username);
  setupLogout();
  setupEventListeners();

  const userDisplay = document.getElementById('userDisplay');
  if (userDisplay) userDisplay.textContent = username;

  setConnectionStatus('Loading Data...', 'warning');

  try {
    await DataManager.initializeData();
    populateCategoryFilter();
    renderDashboard();
    setConnectionStatus(DataManager.getDataSource(), 'success');
    startLiveUpdates();
  } catch (error) {
    console.error(error);
    setConnectionStatus('Data Error', 'danger');
    showNotification('Unable to initialize dashboard data.', 'danger');
  }
});

function updateGreeting(username) {
  const greetingElement = document.getElementById('greeting');
  if (!greetingElement) return;

  const hour = new Date().getHours();
  let timeOfDay = 'Good Night';

  if (hour >= 5 && hour < 12) timeOfDay = 'Good Morning';
  else if (hour >= 12 && hour < 17) timeOfDay = 'Good Afternoon';
  else if (hour >= 17 && hour < 21) timeOfDay = 'Good Evening';

  greetingElement.textContent = `${timeOfDay}, ${username}!`;
}

function setupLogout() {
  const logoutBtn = document.getElementById('logoutBtn');
  const logoutLink = document.getElementById('logoutLink');

  function performLogout(event) {
    if (event) event.preventDefault();
    if (liveUpdateTimer) clearInterval(liveUpdateTimer);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
  }

  if (logoutBtn) logoutBtn.addEventListener('click', performLogout);
  if (logoutLink) logoutLink.addEventListener('click', performLogout);
}

function setupEventListeners() {
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const stockFilter = document.getElementById('stockFilter');
  const minPrice = document.getElementById('minPrice');
  const maxPrice = document.getElementById('maxPrice');
  const sortSelect = document.getElementById('sortSelect');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const exportCsvBtn = document.getElementById('exportCsvBtn');
  const liveUpdateBtn = document.getElementById('liveUpdateBtn');

  searchInput.addEventListener('input', () => {
    DataManager.updateState({ searchQuery: searchInput.value });
    renderDashboard();
  });

  categoryFilter.addEventListener('change', () => {
    DataManager.updateState({ filters: { category: categoryFilter.value } });
    renderDashboard();
  });

  stockFilter.addEventListener('change', () => {
    DataManager.updateState({ filters: { stockStatus: stockFilter.value } });
    renderDashboard();
  });

  const updatePriceFilters = () => {
    DataManager.updateState({
      filters: {
        minPrice: minPrice.value === '' ? null : Number(minPrice.value),
        maxPrice: maxPrice.value === '' ? null : Number(maxPrice.value)
      }
    });
    renderDashboard();
  };

  minPrice.addEventListener('input', updatePriceFilters);
  maxPrice.addEventListener('input', updatePriceFilters);

  sortSelect.addEventListener('change', () => {
    DataManager.updateState({ sort: sortSelect.value });
    renderDashboard();
  });

  resetFiltersBtn.addEventListener('click', () => {
    DataManager.resetState();
    searchInput.value = '';
    categoryFilter.value = 'all';
    stockFilter.value = 'all';
    minPrice.value = '';
    maxPrice.value = '';
    sortSelect.value = 'name-asc';
    renderDashboard();
  });

  exportCsvBtn.addEventListener('click', () => {
    const currentView = DataManager.applyFilters();
    if (!currentView.length) {
      showNotification('There is no data to export with the current filters.', 'warning');
      return;
    }

    const csvContent = DataManager.exportToCSV(currentView);
    DataManager.downloadCSV(csvContent, 'fittrack_inventory_export.csv');
    showNotification(`Exported ${currentView.length} product(s) to CSV.`, 'success');
  });

  liveUpdateBtn.addEventListener('click', toggleLiveUpdates);
}

function populateCategoryFilter() {
  const categoryFilter = document.getElementById('categoryFilter');
  const categories = [...new Set(DataManager.getProducts().map((product) => product.category))].sort();

  categories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function renderDashboard() {
  const filteredProducts = DataManager.applyFilters();
  updateStatistics(filteredProducts);
  updateInventoryTable(filteredProducts);
  updateLowStockAlerts();
  updateSearchResults(DataManager.getState().searchQuery);
  updateRecentChangesTable();
  DashboardCharts.updateCharts(filteredProducts);

  const resultsSummary = document.getElementById('resultsSummary');
  resultsSummary.textContent = `${filteredProducts.length} of ${DataManager.getProducts().length} products shown`;
}

function updateStatistics(products) {
  const stats = DataManager.getStockStatistics(products);
  const values = [
    stats.totalProducts.toLocaleString(),
    phpCurrency.format(stats.totalValue),
    stats.lowStockCount.toLocaleString(),
    stats.outOfStockCount.toLocaleString()
  ];

  values.forEach((value, index) => {
    const valueElement = document.getElementById(`stat${index + 1}-value`);
    if (valueElement) valueElement.textContent = value;
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function highlightMatch(text, query) {
  const safeText = escapeHtml(text);
  const normalizedQuery = String(query || '').trim();
  if (!normalizedQuery) return safeText;

  const escapedQuery = normalizedQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  return safeText.replace(regex, '<mark class="search-highlight">$1</mark>');
}

function updateInventoryTable(products) {
  const tableBody = document.getElementById('inventoryTableBody');
  const emptyState = document.getElementById('emptyState');
  const searchQuery = DataManager.getState().searchQuery;

  // Remove old DOM rows before creating the new filtered rows.
  tableBody.innerHTML = '';

  if (!products.length) {
    emptyState.classList.remove('d-none');
    return;
  }

  emptyState.classList.add('d-none');

  products.forEach((product) => {
    const status = DataManager.getStockStatus(product);
    const row = document.createElement('tr');

    if (status === 'low stock') row.classList.add('low-stock-row');
    if (status === 'out of stock') row.classList.add('out-of-stock-row');

    const statusClass = {
      'in stock': 'bg-success',
      'low stock': 'bg-warning text-dark',
      'out of stock': 'bg-danger'
    }[status];

    row.innerHTML = `
      <td>${highlightMatch(product.sku, searchQuery)}</td>
      <td class="fw-semibold">${highlightMatch(product.name, searchQuery)}</td>
      <td>${escapeHtml(product.category)}</td>
      <td class="text-end">${product.quantity}</td>
      <td class="text-end">${product.reorderLevel}</td>
      <td class="text-end">${phpCurrency.format(product.unitPrice)}</td>
      <td class="text-end fw-semibold">${phpCurrency.format(product.quantity * product.unitPrice)}</td>
      <td><span class="badge status-badge ${statusClass}">${toTitleCase(status)}</span></td>
      <td>${escapeHtml(product.supplier)}</td>
    `;

    tableBody.appendChild(row);
  });
}

function updateSearchResults(query) {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  if (query) {
    searchInput.setAttribute('aria-label', `Search active: ${query}`);
  } else {
    searchInput.setAttribute('aria-label', 'Search products by name or SKU');
  }
}

function updateLowStockAlerts() {
  const alertElement = document.getElementById('lowStockAlert');
  const alertText = document.getElementById('lowStockAlertText');
  const lowStock = DataManager.getLowStockProducts();
  const outOfStock = DataManager.getOutOfStockProducts();

  if (!lowStock.length && !outOfStock.length) {
    alertElement.classList.add('d-none');
    return;
  }

  const lowNames = lowStock.map((product) => `${product.name} (${product.quantity} left)`).join(', ');
  const outNames = outOfStock.map((product) => product.name).join(', ');
  const parts = [];

  if (lowNames) parts.push(`<strong>Low stock:</strong> ${escapeHtml(lowNames)}`);
  if (outNames) parts.push(`<strong>Out of stock:</strong> ${escapeHtml(outNames)}`);

  alertText.innerHTML = parts.join('<br>');
  alertElement.classList.remove('d-none');
}

function startLiveUpdates() {
  if (liveUpdateTimer) clearInterval(liveUpdateTimer);
  liveUpdateTimer = setInterval(simulateInventoryUpdate, LIVE_UPDATE_INTERVAL);
}

function toggleLiveUpdates() {
  const currentState = DataManager.getState();
  const enabled = !currentState.liveUpdatesEnabled;
  DataManager.updateState({ liveUpdatesEnabled: enabled });

  const buttonText = document.getElementById('liveUpdateText');
  const button = document.getElementById('liveUpdateBtn');

  if (enabled) {
    buttonText.textContent = 'Pause Live Updates';
    button.classList.remove('btn-outline-secondary');
    button.classList.add('btn-outline-primary');
    startLiveUpdates();
    showNotification('Real-time inventory simulation resumed.', 'info');
  } else {
    if (liveUpdateTimer) clearInterval(liveUpdateTimer);
    liveUpdateTimer = null;
    buttonText.textContent = 'Resume Live Updates';
    button.classList.remove('btn-outline-primary');
    button.classList.add('btn-outline-secondary');
    showNotification('Real-time inventory simulation paused.', 'secondary');
  }
}

async function simulateInventoryUpdate() {
  if (!DataManager.getState().liveUpdatesEnabled) return;

  const products = DataManager.getProducts();
  if (!products.length) return;

  const selected = products[Math.floor(Math.random() * products.length)];
  const possibleChanges = [-3, -2, -1, 1, 2, 3];
  const change = possibleChanges[Math.floor(Math.random() * possibleChanges.length)];
  const oldQuantity = selected.quantity;
  const newQuantity = Math.max(0, oldQuantity + change);
  const actualChange = newQuantity - oldQuantity;

  // Avoid a no-change result when the product is already at zero.
  if (actualChange === 0) return;

  const updatedProduct = DataManager.updateProductStock(selected.id, newQuantity);

  recentChanges.unshift({
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    product: updatedProduct.name,
    change: actualChange,
    quantity: updatedProduct.quantity
  });
  recentChanges = recentChanges.slice(0, 8);

  renderDashboard();
  updateLastUpdatedBadge();

  const verb = actualChange > 0 ? 'increased' : 'decreased';
  showNotification(`${updatedProduct.name} stock ${verb} by ${Math.abs(actualChange)}. New quantity: ${updatedProduct.quantity}.`, actualChange > 0 ? 'success' : 'warning');

  // When XAMPP is used, also persist the quantity to the PHP/JSON backend.
  await DataManager.syncProductStock(updatedProduct);
}

function updateRecentChangesTable() {
  const tableBody = document.getElementById('activityTableBody');
  tableBody.innerHTML = '';

  if (!recentChanges.length) {
    const row = document.createElement('tr');
    row.innerHTML = '<td colspan="4" class="text-center text-muted py-4">Live inventory changes will appear here every 10 seconds.</td>';
    tableBody.appendChild(row);
    return;
  }

  recentChanges.forEach((change) => {
    const row = document.createElement('tr');
    const changeClass = change.change > 0 ? 'text-success' : 'text-danger';
    const sign = change.change > 0 ? '+' : '';

    row.innerHTML = `
      <td>${escapeHtml(change.time)}</td>
      <td>${escapeHtml(change.product)}</td>
      <td class="fw-semibold ${changeClass}">${sign}${change.change}</td>
      <td>${change.quantity}</td>
    `;
    tableBody.appendChild(row);
  });
}

function updateLastUpdatedBadge() {
  const badge = document.getElementById('lastUpdatedBadge');
  badge.textContent = `Updated ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;
}

function showNotification(message, type = 'info') {
  const notificationArea = document.getElementById('notificationArea');
  if (!notificationArea) return;

  const alert = document.createElement('div');
  const bootstrapType = type === 'secondary' ? 'secondary' : type;
  alert.className = `alert alert-${bootstrapType} alert-dismissible fade show shadow live-notification`;
  alert.setAttribute('role', 'alert');
  alert.innerHTML = `
    ${escapeHtml(message)}
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
  `;

  notificationArea.appendChild(alert);

  setTimeout(() => {
    if (alert.parentNode) alert.remove();
  }, 4500);
}

function setConnectionStatus(text, type) {
  const badge = document.getElementById('connectionBadge');
  if (!badge) return;
  badge.textContent = text;
  badge.className = `badge bg-${type} fs-6`;
}

function toTitleCase(text) {
  return text.replace(/\b\w/g, (letter) => letter.toUpperCase());
}
