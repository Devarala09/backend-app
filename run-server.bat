@echo off
echo Starting Transaction Categorization API server...
echo.
start cmd /k "node simple-server.js"
echo Server started in a new window.
echo.
echo To test the API, open another terminal and run:
echo npm test
echo.
echo Press any key to exit...
pause > nul
