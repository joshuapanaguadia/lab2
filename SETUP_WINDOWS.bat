@echo off
setlocal
where composer >nul 2>nul || (echo Composer is not installed or not in PATH. Install Composer first, then run this file again.& pause & exit /b 1)
if not exist .env copy .env.example .env
call composer install
call php artisan key:generate
call php artisan migrate:fresh --seed
call php artisan optimize:clear
echo.
echo Setup complete. Login: admin@fittrack.test / password123
echo Run: php artisan serve
pause
