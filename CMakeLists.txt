cmake_minimum_required(VERSION 3.10)
project(DSVisualizer)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED True)

# We need threads for cpp-httplib
find_package(Threads REQUIRED)

# Executable
add_executable(dsa_visualizer src/main.cpp)

# Include directory for vendored headers
target_include_directories(dsa_visualizer PRIVATE include)

# Windows specific networking library required by cpp-httplib
if(WIN32)
    target_link_libraries(dsa_visualizer PRIVATE Threads::Threads ws2_32)
else()
    target_link_libraries(dsa_visualizer PRIVATE Threads::Threads)
endif()
