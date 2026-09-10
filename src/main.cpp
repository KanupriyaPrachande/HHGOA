#include <cstdlib>
#include "../include/httplib.h"
#define JSON_HAS_CPP_14 1
#include "../include/json.hpp"
#include "algorithms/sorting.hpp"
#include "algorithms/searching.hpp"
#include "algorithms/arrays.hpp"
#include "algorithms/linkedlists.hpp"
#include "algorithms/stacks_queues.hpp"
#include "algorithms/trees.hpp"
#include "algorithms/graphs.hpp"
#include <iostream>
#include <vector>
#include <random>
#include <string>

using namespace httplib;
using json = nlohmann::json;

std::vector<int> generateRandomArray(int size) {
    std::vector<int> arr(size);
    std::random_device rd;
    std::mt19937 gen(rd());
    std::uniform_int_distribution<> dis(5, 100);
    for (int i = 0; i < size; ++i) {
        arr[i] = dis(gen);
    }
    return arr;
}

int main() {
    Server svr;

    auto ret = svr.set_mount_point("/", "./public");
    if (!ret) {
        std::cerr << "The 'public' directory doesn't exist. Please run the executable from the project root." << std::endl;
        return 1;
    }

    svr.Get("/api/sort", [](const Request& req, Response& res) {
        std::string algo = req.get_param_value("algo");
        std::string size_str = req.get_param_value("size");
        
        int size = 20;
        if (!size_str.empty()) {
            try {
                size = std::stoi(size_str);
            } catch (...) {
                size = 20;
            }
        }
        
        if (size <= 0 || size > 500) {
            size = 20;
        }

        std::vector<int> arr = generateRandomArray(size);
        json result;

        if (algo == "bubble") {
            result = SortingVisualizer::bubbleSort(arr);
        } else if (algo == "selection") {
            result = SortingVisualizer::selectionSort(arr);
        } else if (algo == "insertion") {
            result = SortingVisualizer::insertionSort(arr);
        } else if (algo == "merge") {
            result = SortingVisualizer::mergeSort(arr);
        } else if (algo == "quicksort") {
            result = SortingVisualizer::quickSort(arr);
        } else if (algo == "heapsort") {
            result = SortingVisualizer::heapSort(arr);
        } else {
            result = SortingVisualizer::bubbleSort(arr);
        }

        res.set_content(result.dump(), "application/json");
    });

    svr.Get("/api/search", [](const Request& req, Response& res) {
        std::string algo = req.get_param_value("algo");
        std::string size_str = req.get_param_value("size");
        std::string target_str = req.get_param_value("target");
        
        int size = 20;
        if (!size_str.empty()) {
            try { size = std::stoi(size_str); } catch (...) { size = 20; }
        }
        if (size <= 0 || size > 500) size = 20;

        std::vector<int> arr = generateRandomArray(size);
        
        // Pick a target. If target is provided, try to parse it. If not, pick a random element from the array 80% of the time, or a random number 20% of the time.
        int target = -1;
        if (!target_str.empty()) {
            try { target = std::stoi(target_str); } catch (...) {}
        }
        
        if (target == -1) {
            std::random_device rd;
            std::mt19937 gen(rd());
            std::uniform_int_distribution<> dis_prob(1, 100);
            if (dis_prob(gen) <= 80) {
                std::uniform_int_distribution<> dis_idx(0, size - 1);
                target = arr[dis_idx(gen)];
            } else {
                std::uniform_int_distribution<> dis_val(5, 100);
                target = dis_val(gen);
            }
        }

        json result;
        if (algo == "binary") {
            result = SearchingVisualizer::binarySearch(arr, target);
        } else {
            result = SearchingVisualizer::linearSearch(arr, target);
        }

        res.set_content(result.dump(), "application/json");
    });

    svr.Get("/api/array", [](const Request& req, Response& res) {
        std::string op = req.get_param_value("op");
        std::string size_str = req.get_param_value("size");
        std::string val_str = req.get_param_value("val");
        std::string idx_str = req.get_param_value("idx");
        
        int size = 10;
        if (!size_str.empty()) try { size = std::stoi(size_str); } catch (...) {}
        
        std::vector<int> arr = generateRandomArray(size);
        
        int val = 99;
        if (!val_str.empty()) try { val = std::stoi(val_str); } catch (...) {}
        
        int idx = size / 2;
        if (!idx_str.empty()) try { idx = std::stoi(idx_str); } catch (...) {}

        json result;
        if (op == "insert") {
            result = ArrayVisualizer::insert(arr, val, idx);
        } else if (op == "delete") {
            result = ArrayVisualizer::remove(arr, idx);
        } else if (op == "twopointers") {
            result = ArrayVisualizer::twoPointers(arr);
        } else {
            result = ArrayVisualizer::traverse(arr);
        }

        res.set_content(result.dump(), "application/json");
    });

    svr.Get("/api/linkedlist", [](const Request& req, Response& res) {
        std::string op = req.get_param_value("op");
        std::string size_str = req.get_param_value("size");
        
        int size = 5;
        if (!size_str.empty()) try { size = std::stoi(size_str); } catch (...) {}
        
        json result;
        if (op == "reverse") {
            result = LinkedListVisualizer::reverse(size);
        } else {
            result = LinkedListVisualizer::insert(size);
        }

        res.set_content(result.dump(), "application/json");
    });

    svr.Get("/api/stack", [](const Request& req, Response& res) {
        std::string size_str = req.get_param_value("size");
        int size = 5;
        if (!size_str.empty()) try { size = std::stoi(size_str); } catch (...) {}
        json result = StackQueueVisualizer::stackOps(size);
        res.set_content(result.dump(), "application/json");
    });

    svr.Get("/api/queue", [](const Request& req, Response& res) {
        std::string size_str = req.get_param_value("size");
        int size = 5;
        if (!size_str.empty()) try { size = std::stoi(size_str); } catch (...) {}
        json result = StackQueueVisualizer::queueOps(size);
        res.set_content(result.dump(), "application/json");
    });

    svr.Get("/api/tree", [](const Request& req, Response& res) {
        std::vector<int> vals = {50, 30, 70, 20, 40, 60, 80};
        json result = TreeVisualizer::buildBST(vals);
        res.set_content(result.dump(), "application/json");
    });

    svr.Get("/api/graph", [](const Request& req, Response& res) {
        json result = GraphVisualizer::bfs();
        res.set_content(result.dump(), "application/json");
    });

    int port = 8080;

    if (const char* env_port = std::getenv("PORT")) {
        port = std::stoi(env_port);
    }

    std::cout << "Starting DSA Visualizer Server on port " << port << std::endl;


    svr.listen("0.0.0.0", port);
    
    return 0;

    }
