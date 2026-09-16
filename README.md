# Laboratory Exercise 5 — FitTrack Pro

**Laravel MVC continuation of the Laboratory 4 FitTrack Pro dashboard, using the required Lab 5 hardware/construction-materials inventory scenario.**

This project follows the Lab 5 specification: Laravel MVC, MySQL, migration, seeder, Eloquent models, Blade views, resource routing, authentication, validation, CRUD, real dashboard statistics, low-stock alerts, transaction tracking, responsive custom CSS, Chart.js, and CSV inventory report.

## Demo login
- Email: `admin@fittrack.test`
- Password: `password123`

## Quick setup (Windows + XAMPP)
1. Install Composer if `composer --version` does not work.
2. Start **MySQL** in XAMPP. Apache is optional when using `php artisan serve`.
3. Open phpMyAdmin and create an empty database named `lab5_inventory`.
4. Extract this project to `C:\xampp\htdocs\Lab5_FitTrackPro_Laravel`.
5. Open the folder in VS Code.
6. In the VS Code terminal run:
   ```powershell
   copy .env.example .env
   composer install
   php artisan key:generate
   php artisan migrate:fresh --seed
   php artisan serve
   ```
   Or double-click `SETUP_WINDOWS.bat` after Composer is installed.
7. Open `http://127.0.0.1:8000` and log in.

## What to test
- Dashboard uses real MySQL values.
- Inventory lists 16 seeded construction/hardware products.
- Add Product validates required fields and unique SKU.
- Edit Product changes the database and records stock movement.
- Delete asks for confirmation.
- Low-stock/out-of-stock rows have warning colors and badges.
- Search/filter works server-side.
- Export Report downloads a CSV.
- Logout protects the dashboard.

## MVC map
- Model: `app/Models/Product.php`, `InventoryTransaction.php`
- View: `resources/views/*.blade.php`
- Controller: `app/Http/Controllers/ProductController.php`, `DashboardController.php`
- Routes: `routes/web.php`
- Database: `database/migrations` and `database/seeders`

## Required screenshots
1. `app/Models/Product.php`
2. `app/Http/Controllers/ProductController.php`
3. `resources/views/products/index.blade.php` and/or `form.blade.php`
4. `public/css/app.css`
5. Login page in browser
6. Dashboard with real statistics
7. Product Index page
8. Add Product form
9. Product Edit page
10. phpMyAdmin → `lab5_inventory` → `products` → Browse
11. GitHub repository showing Laravel project files
12. Terminal after `php artisan migrate:fresh --seed` and `php artisan route:list`

## Suggested GitHub commit
`Added Laboratory Exercise 5: Laravel MVC Inventory Management System`
