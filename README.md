# DSA Visualizer

A professional-grade Data Structures and Algorithms Visualizer built with a pure C++ backend and a Vanilla JS/HTML/CSS frontend.

## Architecture

This project strictly separates algorithm execution from visualization:

- **Backend (C++17)**: Uses `cpp-httplib` for the local HTTP server and `nlohmann/json` for serialization. The backend implements the core algorithm logic. Rather than pausing execution for "live-stepping", the algorithm runs entirely and records every atomic change (comparisons, swaps, overwrites) as a "Step" object. The entire sequence is sent back to the frontend.
- **Frontend (Vanilla JS)**: A responsive single-page application (SPA) that queries the C++ API (`/api/sort`) and animates the returned step data. The frontend performs zero algorithm computation.

## Build and Run Instructions (Windows)

> [!WARNING]
> **Compiler Requirements:** This project uses modern C++ standard library features (`<thread>`, `<mutex>`) which are broken or missing in older MinGW distributions (e.g., GCC 6.3.0). You must use a modern compiler such as **GCC 8+ (with POSIX threads enabled)**, **MSYS2 MinGW-w64**, or **MSVC (Visual Studio)**.

This project requires zero external package managers. The dependencies (`httplib.h` and `json.hpp`) are vendored in the `include/` directory.

### Method 1: Using the provided build script
If you have a modern `g++` in your system PATH, you can build and run the server with a single click:
1. Double-click `build.bat` in the project root.
2. The script will compile the code and start the server automatically.

### Method 2: Manual g++ command
Run this from the project root:
```bash
g++ -std=c++17 src/main.cpp -I include -o dsa_visualizer.exe -lws2_32 -static -static-libgcc -static-libstdc++
./dsa_visualizer.exe
```

### Method 3: CMake
```bash
mkdir build
cd build
cmake ..
cmake --build .
```

Once the server is running, open [http://localhost:8080](http://localhost:8080) in your web browser.

## API Structure

Example: `GET /api/sort?algo=quicksort&size=20`

Returns:
```json
{
  "algorithm": "Quick Sort",
  "time_complexity": "O(N log N)",
  "space_complexity": "O(log N)",
  "steps": [
    {
      "array": [30, 15, 80, 45],
      "compare": [0, 3],
      "swap": [],
      "overwrite": []
    }
  ]
}
```
