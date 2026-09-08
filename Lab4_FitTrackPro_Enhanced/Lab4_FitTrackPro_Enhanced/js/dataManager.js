/* =====================================================
   Laboratory Exercise 4 - Data Management Module
   Handles async data loading, filtering, searching,
   sorting, statistics, export, and stock updates.
   ===================================================== */

const DataManager = (() => {
  const API_URL = 'api/products.php';
  const JSON_URL = 'data/products.json';

  // Fallback keeps the dashboard working even if it is opened directly
  // without Live Server/XAMPP.
  const fallbackProducts = [
    { id: 1, sku: 'FT-1001', name: 'Treadmill Pro X200', category: 'Cardio Equipment', quantity: 8, reorderLevel: 3, unitPrice: 65000, supplier: 'ActiveGear PH', lastUpdated: '2026-09-08T09:15:00' },
    { id: 2, sku: 'FT-1002', name: 'Spin Exercise Bike', category: 'Cardio Equipment', quantity: 2, reorderLevel: 4, unitPrice: 28500, supplier: 'MotionWorks', lastUpdated: '2026-09-08T09:20:00' },
    { id: 3, sku: 'FT-2001', name: 'Adjustable Dumbbell Set', category: 'Strength Equipment', quantity: 18, reorderLevel: 8, unitPrice: 7800, supplier: 'IronCore Supply', lastUpdated: '2026-09-08T09:25:00' },
    { id: 4, sku: 'FT-2002', name: 'Cast Iron Kettlebell 16kg', category: 'Strength Equipment', quantity: 14, reorderLevel: 6, unitPrice: 2450, supplier: 'IronCore Supply', lastUpdated: '2026-09-08T09:30:00' },
    { id: 5, sku: 'FT-3001', name: 'Premium Yoga Mat', category: 'Accessories', quantity: 4, reorderLevel: 10, unitPrice: 1250, supplier: 'FlexLife', lastUpdated: '2026-09-08T09:35:00' },
    { id: 6, sku: 'FT-3002', name: 'Resistance Band Set', category: 'Accessories', quantity: 0, reorderLevel: 8, unitPrice: 850, supplier: 'FlexLife', lastUpdated: '2026-09-08T09:40:00' },
    { id: 7, sku: 'FT-3003', name: 'Training Gloves', category: 'Accessories', quantity: 20, reorderLevel: 7, unitPrice: 720, supplier: 'MotionWorks', lastUpdated: '2026-09-08T09:45:00' },
    { id: 8, sku: 'FT-4001', name: 'Foam Roller Pro', category: 'Recovery', quantity: 3, reorderLevel: 5, unitPrice: 980, supplier: 'RecoverRight', lastUpdated: '2026-09-08T09:50:00' },
    { id: 9, sku: 'FT-4002', name: 'Massage Gun Mini', category: 'Recovery', quantity: 7, reorderLevel: 3, unitPrice: 3650, supplier: 'RecoverRight', lastUpdated: '2026-09-08T09:55:00' },
    { id: 10, sku: 'FT-5001', name: 'Smart Fitness Watch', category: 'Wearables', quantity: 6, reorderLevel: 5, unitPrice: 5990, supplier: 'PulseTech', lastUpdated: '2026-09-08T10:00:00' },
    { id: 11, sku: 'FT-6001', name: 'Whey Protein 2lb', category: 'Supplements', quantity: 12, reorderLevel: 8, unitPrice: 1890, supplier: 'NutriFit', lastUpdated: '2026-09-08T10:05:00' },
    { id: 12, sku: 'FT-6002', name: 'Electrolyte Drink Mix', category: 'Supplements', quantity: 5, reorderLevel: 5, unitPrice: 650, supplier: 'NutriFit', lastUpdated: '2026-09-08T10:10:00' }
  ];

  let products = [];
  let dataSource = 'fallback';

  // Central state object required by Laboratory 4.
  const state = {
    filters: {
      category: 'all',
      stockStatus: 'all',
      minPrice: null,
      maxPrice: null
    },
    searchQuery: '',
    sort: 'name-asc',
    liveUpdatesEnabled: true
  };

  const clone = (data) => JSON.parse(JSON.stringify(data));

  async function fetchJson(url, options = {}) {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    return response.json();
  }

  async function initializeData() {
    // 1) Try the PHP API when running in XAMPP.
    try {
      const apiData = await fetchJson(API_URL, { cache: 'no-store' });
      if (Array.isArray(apiData) && apiData.length) {
        products = apiData;
        dataSource = 'PHP API';
        return getProducts();
      }
    } catch (error) {
      console.info('PHP API unavailable. Trying local JSON file.', error.message);
    }

    // 2) Try local JSON when running through Live Server.
    try {
      const jsonData = await fetchJson(JSON_URL, { cache: 'no-store' });
      if (Array.isArray(jsonData) && jsonData.length) {
        products = jsonData;
        dataSource = 'Local JSON';
        return getProducts();
      }
    } catch (error) {
      console.info('Local JSON unavailable. Using fallback JavaScript data.', error.message);
    }

    // 3) Direct file opening still works with hardcoded sample data.
    products = clone(fallbackProducts);
    dataSource = 'JavaScript Fallback';
    return getProducts();
  }

  function getProducts() {
    return clone(products);
  }

  function getDataSource() {
    return dataSource;
  }

  function getProductById(id) {
    const product = products.find((item) => item.id === Number(id));
    return product ? clone(product) : null;
  }

  function getProductsByCategory(category) {
    if (!category || category === 'all') return getProducts();
    return clone(products.filter((item) => item.category === category));
  }

  function getStockStatus(product) {
    if (product.quantity === 0) return 'out of stock';
    if (product.quantity <= product.reorderLevel) return 'low stock';
    return 'in stock';
  }

  function getLowStockProducts() {
    return clone(products.filter((product) => product.quantity > 0 && product.quantity <= product.reorderLevel));
  }

  function getOutOfStockProducts() {
    return clone(products.filter((product) => product.quantity === 0));
  }

  function getStockStatistics(productList = products) {
    const list = productList || [];
    const totalValue = list.reduce((sum, product) => sum + product.quantity * product.unitPrice, 0);
    const totalQuantity = list.reduce((sum, product) => sum + product.quantity, 0);
    const lowStockCount = list.filter((product) => getStockStatus(product) === 'low stock').length;
    const outOfStockCount = list.filter((product) => getStockStatus(product) === 'out of stock').length;

    return {
      totalProducts: list.length,
      totalQuantity,
      totalValue,
      lowStockCount,
      outOfStockCount
    };
  }

  function getCategorySummary(productList = products) {
    return Object.values(productList.reduce((summary, product) => {
      if (!summary[product.category]) {
        summary[product.category] = {
          category: product.category,
          totalValue: 0,
          totalQuantity: 0,
          productCount: 0
        };
      }

      summary[product.category].totalValue += product.quantity * product.unitPrice;
      summary[product.category].totalQuantity += product.quantity;
      summary[product.category].productCount += 1;
      return summary;
    }, {}));
  }

  function filterByCategory(productList, category) {
    if (!category || category === 'all') return productList;
    return productList.filter((product) => product.category === category);
  }

  function filterByStockStatus(productList, status) {
    if (!status || status === 'all') return productList;
    return productList.filter((product) => getStockStatus(product) === status);
  }

  function filterByPriceRange(productList, min, max) {
    return productList.filter((product) => {
      const meetsMin = min === null || min === '' || Number.isNaN(Number(min)) || product.unitPrice >= Number(min);
      const meetsMax = max === null || max === '' || Number.isNaN(Number(max)) || product.unitPrice <= Number(max);
      return meetsMin && meetsMax;
    });
  }

  function searchProducts(query, productList = products) {
    const normalizedQuery = String(query || '').trim().toLowerCase();
    if (!normalizedQuery) return productList;

    return productList.filter((product) =>
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.sku.toLowerCase().includes(normalizedQuery)
    );
  }

  function sortProducts(productList, sortOption) {
    const list = [...productList];

    switch (sortOption) {
      case 'name-desc':
        return list.sort((a, b) => b.name.localeCompare(a.name));
      case 'price-asc':
        return list.sort((a, b) => a.unitPrice - b.unitPrice);
      case 'price-desc':
        return list.sort((a, b) => b.unitPrice - a.unitPrice);
      case 'quantity-asc':
        return list.sort((a, b) => a.quantity - b.quantity);
      case 'value-desc':
        return list.sort((a, b) => (b.quantity * b.unitPrice) - (a.quantity * a.unitPrice));
      case 'name-asc':
      default:
        return list.sort((a, b) => a.name.localeCompare(b.name));
    }
  }

  function applyFilters() {
    let result = getProducts();
    result = filterByCategory(result, state.filters.category);
    result = filterByStockStatus(result, state.filters.stockStatus);
    result = filterByPriceRange(result, state.filters.minPrice, state.filters.maxPrice);
    result = searchProducts(state.searchQuery, result);
    result = sortProducts(result, state.sort);
    return result;
  }

  function updateState(partialState) {
    if (partialState.filters) {
      state.filters = { ...state.filters, ...partialState.filters };
    }

    if (Object.prototype.hasOwnProperty.call(partialState, 'searchQuery')) {
      state.searchQuery = partialState.searchQuery;
    }

    if (partialState.sort) {
      state.sort = partialState.sort;
    }

    if (Object.prototype.hasOwnProperty.call(partialState, 'liveUpdatesEnabled')) {
      state.liveUpdatesEnabled = partialState.liveUpdatesEnabled;
    }
  }

  function resetState() {
    state.filters = {
      category: 'all',
      stockStatus: 'all',
      minPrice: null,
      maxPrice: null
    };
    state.searchQuery = '';
    state.sort = 'name-asc';
  }

  function getState() {
    return clone(state);
  }

  function updateProductStock(id, newQuantity) {
    const product = products.find((item) => item.id === Number(id));
    if (!product) return null;

    product.quantity = Math.max(0, Number(newQuantity));
    product.lastUpdated = new Date().toISOString();
    return clone(product);
  }

  async function syncProductStock(product) {
    // Optional backend write. It succeeds when the project is running in XAMPP.
    try {
      await fetchJson(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: product.id, quantity: product.quantity })
      });
      return true;
    } catch (error) {
      // Live Server/direct-open mode uses client-side simulation only.
      return false;
    }
  }

  function exportToCSV(data) {
    const headers = ['ID', 'SKU', 'Product Name', 'Category', 'Quantity', 'Reorder Level', 'Unit Price', 'Inventory Value', 'Stock Status', 'Supplier'];
    const rows = data.map((product) => [
      product.id,
      product.sku,
      product.name,
      product.category,
      product.quantity,
      product.reorderLevel,
      product.unitPrice,
      product.quantity * product.unitPrice,
      getStockStatus(product),
      product.supplier
    ]);

    const escapeCsv = (value) => `"${String(value).replace(/"/g, '""')}"`;
    return [headers, ...rows]
      .map((row) => row.map(escapeCsv).join(','))
      .join('\n');
  }

  function downloadCSV(csvContent, filename = 'fittrack_inventory.csv') {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return {
    initializeData,
    getProducts,
    getDataSource,
    getProductById,
    getProductsByCategory,
    getLowStockProducts,
    getOutOfStockProducts,
    getStockStatistics,
    getCategorySummary,
    getStockStatus,
    filterByCategory,
    filterByStockStatus,
    filterByPriceRange,
    searchProducts,
    applyFilters,
    updateState,
    resetState,
    getState,
    updateProductStock,
    syncProductStock,
    exportToCSV,
    downloadCSV
  };
})();
