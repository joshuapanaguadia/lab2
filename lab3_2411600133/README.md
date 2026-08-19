# Laboratory Exercise 3 – FitTrack Pro
## Responsive Login & Dashboard System (Bootstrap 5 + JavaScript)

### Theme
**Fitness Tracker Dashboard**

### Demo Login Credentials
- Username: `admin`
- Password: `password123`

### How to Open in VS Code
1. Extract this folder.
2. Open the folder in VS Code (`File → Open Folder`).
3. Right-click `index.html` → **Open with Live Server**.
4. Or copy the folder into your XAMPP `htdocs` and open:
   `http://localhost/lab3_FitnessTracker/`

### Folder Structure
```
lab3_FitnessTracker/
├── index.html          ← Login page
├── dashboard.html      ← Dashboard page
├── css/
│   └── style.css       ← Custom theme (Emerald colors)
├── js/
│   ├── login.js        ← Login logic + localStorage
│   └── dashboard.js    ← Dashboard logic, greeting, stats, logout
├── assets/             ← (empty – you can add a logo here)
└── README.md
```

### Color Scheme Used (Emerald Theme)
| Color Name    | Hex Code  | Usage                          |
|---------------|-----------|--------------------------------|
| Primary       | #0d5c3e   | Headers, navbar, buttons       |
| Secondary     | #1a936f   | Accents, links                 |
| Background    | #f0f7f4   | Page background                |
| Text          | #1a2e24   | Main text                      |
| Accent        | #f3a712   | Highlights, important numbers  |
| Light Accent  | #d4ece4   | Cards / hover backgrounds      |

### Features Implemented
- Responsive Bootstrap 5 layout (mobile / tablet / desktop)
- Custom CSS theme overriding Bootstrap colors
- Login authentication with localStorage
- Time-based greeting (Good Morning / Afternoon / Evening / Night)
- Dynamic statistic cards
- Dynamic activity table
- Logout clears session and redirects
- Protected dashboard (redirects if not logged in)

### Student ID / Name
Replace the folder name with your real Student ID before submitting  
(example: `lab3_20251234`)

Good luck!
