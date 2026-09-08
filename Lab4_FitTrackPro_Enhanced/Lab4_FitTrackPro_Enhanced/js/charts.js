/* =====================================================
   Laboratory Exercise 4 - Chart.js Visualization Module
   Creates and updates responsive dashboard charts.
   ===================================================== */

const DashboardCharts = (() => {
  let inventoryValueChart = null;
  let stockStatusChart = null;
  let topProductsChart = null;

  const palette = {
    primary: '#0d5c3e',
    secondary: '#1a936f',
    accent: '#f3a712',
    danger: '#dc3545',
    info: '#17a2b8',
    violet: '#6f42c1',
    muted: '#8aa99d'
  };

  function chartAvailable() {
    return typeof Chart !== 'undefined';
  }

  function buildCategoryData(products) {
    const summaries = DataManager.getCategorySummary(products);
    return {
      labels: summaries.map((item) => item.category),
      values: summaries.map((item) => item.totalValue)
    };
  }

  function buildStatusData(products) {
    const counts = {
      'in stock': 0,
      'low stock': 0,
      'out of stock': 0
    };

    products.forEach((product) => {
      counts[DataManager.getStockStatus(product)] += 1;
    });

    return {
      labels: ['In Stock', 'Low Stock', 'Out of Stock'],
      values: [counts['in stock'], counts['low stock'], counts['out of stock']]
    };
  }

  function buildTopProductsData(products) {
    const topProducts = [...products]
      .sort((a, b) => (b.quantity * b.unitPrice) - (a.quantity * a.unitPrice))
      .slice(0, 5);

    return {
      labels: topProducts.map((product) => product.name),
      values: topProducts.map((product) => product.quantity * product.unitPrice)
    };
  }

  function currencyTick(value) {
    return `₱${Number(value).toLocaleString('en-PH')}`;
  }

  function createCharts(products) {
    if (!chartAvailable()) {
      console.warn('Chart.js did not load. Tables and filters will still work.');
      return;
    }

    const categoryData = buildCategoryData(products);
    const statusData = buildStatusData(products);
    const topData = buildTopProductsData(products);

    inventoryValueChart = new Chart(document.getElementById('inventoryValueChart'), {
      type: 'bar',
      data: {
        labels: categoryData.labels,
        datasets: [{
          label: 'Inventory Value (₱)',
          data: categoryData.values,
          backgroundColor: palette.secondary,
          borderColor: palette.primary,
          borderWidth: 1,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: { label: (context) => ` ${currencyTick(context.raw)}` }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: currencyTick }
          }
        }
      }
    });

    stockStatusChart = new Chart(document.getElementById('stockStatusChart'), {
      type: 'doughnut',
      data: {
        labels: statusData.labels,
        datasets: [{
          data: statusData.values,
          backgroundColor: [palette.secondary, palette.accent, palette.danger],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });

    topProductsChart = new Chart(document.getElementById('topProductsChart'), {
      type: 'bar',
      data: {
        labels: topData.labels,
        datasets: [{
          label: 'Inventory Value (₱)',
          data: topData.values,
          backgroundColor: [palette.primary, palette.secondary, palette.info, palette.violet, palette.accent],
          borderRadius: 6
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: { label: (context) => ` ${currencyTick(context.raw)}` }
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            ticks: { callback: currencyTick }
          }
        }
      }
    });
  }

  function updateCharts(products) {
    if (!chartAvailable()) return;

    if (!inventoryValueChart || !stockStatusChart || !topProductsChart) {
      createCharts(products);
      return;
    }

    const categoryData = buildCategoryData(products);
    inventoryValueChart.data.labels = categoryData.labels;
    inventoryValueChart.data.datasets[0].data = categoryData.values;
    inventoryValueChart.update();

    const statusData = buildStatusData(products);
    stockStatusChart.data.labels = statusData.labels;
    stockStatusChart.data.datasets[0].data = statusData.values;
    stockStatusChart.update();

    const topData = buildTopProductsData(products);
    topProductsChart.data.labels = topData.labels;
    topProductsChart.data.datasets[0].data = topData.values;
    topProductsChart.update();
  }

  return { createCharts, updateCharts };
})();
