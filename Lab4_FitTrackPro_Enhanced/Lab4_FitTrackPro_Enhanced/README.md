# Laboratory Exercise 4 – FitTrack Pro Enhanced Inventory Dashboard

This project upgrades the original **Laboratory Exercise 3 FitTrack Pro login/dashboard** into a Laboratory 4 dashboard with advanced JavaScript, asynchronous data loading, filters, search, low-stock alerts, CSV export, real-time simulation, and Chart.js visualizations.

## Demo Login
- Username: `admin`
- Password: `password123`

## What was added for Laboratory 4
- Advanced DOM manipulation and dynamic table rendering
- Async/await + Fetch API data loading
- DataManager module (`js/dataManager.js`)
- Client-side state management
- Category, stock-status, and price-range filters
- Real-time search by product name or SKU with highlighted matches
- Sorting controls
- Low-stock and out-of-stock alerts
- CSV export of the current filtered view
- Chart.js responsive charts:
  - Inventory Value by Category
  - Stock Status Distribution
  - Top 5 Products by Inventory Value
- Simulated real-time stock changes every 10 seconds
- Recent inventory changes table + notifications
- Optional PHP backend (`api/products.php`) for XAMPP
- Responsive Bootstrap 5 layout and custom styling

## Folder Structure
```text
Lab4_FitTrackPro_Enhanced/
├── index.html
├── dashboard.html
├── README.md
├── REPORT_GUIDE.md
├── css/
│   └── style.css
├── js/
│   ├── login.js
│   ├── dataManager.js
│   ├── charts.js
│   └── dashboard.js
├── data/
│   └── products.json
└── api/
    └── products.php
```

## Fastest Way to Run in VS Code
1. Extract the ZIP.
2. Open the whole `Lab4_FitTrackPro_Enhanced` folder in VS Code.
3. Install the **Live Server** extension if you do not already have it.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Log in with `admin` / `password123`.
6. The dashboard will load from `data/products.json`. All Laboratory 4 client-side features work in Live Server.

## XAMPP Method (recommended for the PHP backend requirement)
1. Copy the whole folder to `C:\xampp\htdocs\Lab4_FitTrackPro_Enhanced`.
2. Start **Apache** from XAMPP Control Panel.
3. Open `http://localhost/Lab4_FitTrackPro_Enhanced/` in Chrome.
4. Log in with the demo credentials.
5. The dashboard first attempts to load `api/products.php` and will persist simulated stock changes to `data/products.json`.

## Important
Internet access is needed for Bootstrap, Bootstrap Icons, and Chart.js because they are loaded from CDN.

See `REPORT_GUIDE.md` for the exact screenshot checklist, answers to the three Laboratory 4 questions, and a sample conclusion.
