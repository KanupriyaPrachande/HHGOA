# ⚡ DS Visualizer

### Interactive Data Structures & Algorithms Visualizer built with C++17

DS Visualizer is a web-based platform for learning Data Structures and Algorithms through interactive visualizations.

The core algorithms are implemented in **C++17**, exposed through a lightweight HTTP server, and visualized using **HTML, CSS and Vanilla JavaScript**.

🔗 **Live Demo:** https://ds-visualizer-30pf.onrender.com/

---

## 🖥️ Preview

<p align="center">
  <img src="https://image.thum.io/get/width/1200/crop/700/https://ds-visualizer-30pf.onrender.com/" alt="DS Visualizer Preview">
</p>

---

## 🚀 Features

- 🔄 Sorting — Bubble, Selection, Insertion, Merge, Quick & Heap
- 🔍 Searching — Linear & Binary Search
- 📦 Arrays — Insert, Delete, Traverse & Two Pointers
- 🔗 Linked Lists — Insert & Reverse
- 📚 Stacks & Queues
- 🌳 Binary Search Trees
- 🕸️ Graph BFS
- 🌙 Dark / Light Theme
- ⚡ Interactive visualizations

---

## 🛠️ Tech Stack

### Backend
- C++17
- cpp-httplib
- nlohmann/json
- CMake
- GCC

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API

### Deployment
- Docker
- Render

---

## 🏗️ Architecture

```text
Browser
   ↓
HTML / CSS / JavaScript
   ↓
HTTP API
   ↓
C++17 Backend
   ↓
DSA Algorithms
   ↓
JSON Response
   ↓
Interactive Visualization
```

The **C++ backend performs the actual algorithm execution**, while JavaScript handles the visualization.

---

## 💻 C++ Concepts Used

- STL `vector`
- Functions & modular programming
- Header files
- Lambda functions
- JSON serialization
- HTTP server programming
- Random number generation
- CMake build system
- Multithreading support

---

## 📂 Project Structure

```text
DS_VISUALIZER/
├── include/
├── src/
│   ├── algorithms/
│   └── main.cpp
├── public/
│   ├── css/
│   └── js/
├── CMakeLists.txt
├── Dockerfile
└── README.md
```

---

## ▶️ Run Locally

```bash
git clone https://github.com/KanupriyaPrachande/DS_VISUALIZER.git
cd DS_VISUALIZER

cmake -S . -B build
cmake --build build
```

Run the generated executable and open:

```text
http://localhost:8080
```

---

## 👩‍💻 Author

**Kanupriya Prachande**

