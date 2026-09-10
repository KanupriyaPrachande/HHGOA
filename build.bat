@echo off
echo Building DSA Visualizer with g++...
C:\msys64\ucrt64\bin\g++.exe -std=c++17 src/main.cpp -I include -o dsa_visualizer.exe -lws2_32 -static -static-libgcc -static-libstdc++
if %errorlevel% neq 0 (
    echo Build failed. Please ensure g++ is in your PATH.
    pause
    exit /b %errorlevel%
)
echo Build successful!
echo Starting server...
dsa_visualizer.exe
