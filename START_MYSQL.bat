@echo off
echo Starting MySQL Service...
net start MySQL80
if %errorlevel% == 0 (
    echo MySQL started successfully!
) else (
    echo Failed to start MySQL. Please run this file as Administrator.
    echo Right-click on START_MYSQL.bat and select "Run as administrator"
)
pause
