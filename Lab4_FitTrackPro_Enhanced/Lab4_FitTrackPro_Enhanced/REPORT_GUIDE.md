# Laboratory 4 Report Guide

## Step-by-step demonstration for your screenshots

1. Open `dashboard.html` in VS Code and show the new chart canvases, filters, search bar, low-stock alert section, export button, and inventory table.
2. Open `js/dataManager.js` and show `initializeData()`, product functions, filtering/search, statistics, state management, and CSV export.
3. Open `js/charts.js` and show the Chart.js configurations for the bar, doughnut, and horizontal bar charts.
4. Open `js/dashboard.js` and show the event listeners for search, category, stock status, price range, sorting, and reset filters.
5. Open `css/style.css` and show the filter panel, chart wrappers, low-stock/out-of-stock table styles, transitions, and responsive media queries.
6. In the browser, log in and capture the full dashboard with all three charts visible.
7. Select a category or stock status and capture the filtered table and updated charts.
8. Type `yoga` or `FT-3001` into Search and capture the highlighted matching text.
9. Capture the yellow Low Stock Alert banner near the top of the dashboard.
10. Click **Export Current View to CSV** and capture the downloaded `fittrack_inventory_export.csv` file/opened CSV.
11. Open Chrome DevTools (`F12`) → Toggle Device Toolbar → choose a phone size and capture the responsive layout.
12. After committing/pushing, capture the GitHub repository and commit history.

## Suggested Git commands
```bash
git add .
git commit -m "Added Laboratory Exercise 4: Enhanced Dashboard with Advanced JavaScript & Interactive Data Visualization"
git push
```

## Question 1
**Explain how DOM manipulation was used to dynamically update the inventory table without reloading the page.**

The dashboard uses JavaScript DOM manipulation to update the inventory table whenever the user searches, filters, sorts, or when the simulated stock data changes. First, the code selects the table body using `document.getElementById('inventoryTableBody')`. The old rows are removed by setting `tableBody.innerHTML = ''`. For every product that passes the active filters, JavaScript creates a new row using `document.createElement('tr')`, adds low-stock or out-of-stock classes using `classList.add()`, fills the cells through `innerHTML`, and inserts the row with `appendChild()`. The search input uses an `input` event listener so results update immediately without a page reload. These methods are appropriate because they allow the page structure and styles to change directly in response to the current application state.

## Question 2
**Explain the charting library chosen and why.**

I used **Chart.js** because it has a simple JavaScript API, supports responsive charts, and works well with Bootstrap layouts. It provides common chart types that are useful in an inventory dashboard, including bar charts and doughnut charts. In this project, Chart.js displays inventory value by category, stock-status distribution, and the top five products by inventory value. The charts can also be updated dynamically when filters or stock data change. I considered Plotly.js and D3.js. Plotly.js is strong for advanced scientific and interactive plots, while D3.js provides very detailed customization, but both are more complex than needed for this dashboard. Chart.js was selected because it is easier to configure while still providing responsive and professional visualizations.

## Question 3
**Compare Laboratory 4 data management with Laboratory 3 localStorage.**

In Laboratory 3, `localStorage` was used mainly to keep the login state and username in the browser. This is simple and persists after refresh, but it is not suitable as the main database for a real-world dashboard because the data is stored only on one browser/device, users can inspect or change it, storage space is limited, and it does not scale well for multiple users. In Laboratory 4, inventory data is managed as JavaScript objects loaded asynchronously through the Fetch API from a PHP API or JSON file. This approach better demonstrates real application data flow and makes it possible to connect the interface to a server. A backend/API is more scalable and can provide centralized persistence and security, but it requires server configuration and more code. JavaScript objects are fast for client-side interaction but are temporary unless they are synchronized with a persistent backend.

## Sample Conclusion

In this laboratory exercise, I improved the previous responsive dashboard by adding advanced JavaScript and interactive data visualization. I learned how to manage application state, fetch data asynchronously, manipulate the DOM, filter and search data in real time, generate CSV reports, display low-stock alerts, and create responsive charts using Chart.js. I also learned how a dashboard can communicate with a simple PHP API and update its interface without reloading the page. These features made the system more interactive, responsive, and useful for inventory decision-making.
