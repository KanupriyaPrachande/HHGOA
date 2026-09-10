#pragma once
#include <vector>
#include <string>
#define JSON_HAS_CPP_14 1
#include "../../include/json.hpp"

using json = nlohmann::json;

class StackQueueVisualizer {
public:
    static json stackOps(int ops) {
        json result;
        result["algorithm"] = "Stack Operations";
        result["time_complexity"] = "O(1)";
        result["space_complexity"] = "O(N)";
        result["steps"] = json::array();

        std::vector<int> stack;
        for (int i = 0; i < ops; ++i) {
            stack.push_back((i + 1) * 10);
            result["steps"].push_back({{"array", stack}, {"operation", "Push " + std::to_string((i + 1) * 10)}});
        }
        for (int i = 0; i < ops / 2; ++i) {
            stack.pop_back();
            result["steps"].push_back({{"array", stack}, {"operation", "Pop"}});
        }
        return result;
    }

    static json queueOps(int ops) {
        json result;
        result["algorithm"] = "Queue Operations";
        result["time_complexity"] = "O(1)";
        result["space_complexity"] = "O(N)";
        result["steps"] = json::array();

        std::vector<int> queue;
        for (int i = 0; i < ops; ++i) {
            queue.push_back((i + 1) * 10);
            result["steps"].push_back({{"array", queue}, {"operation", "Enqueue " + std::to_string((i + 1) * 10)}});
        }
        for (int i = 0; i < ops / 2; ++i) {
            queue.erase(queue.begin());
            result["steps"].push_back({{"array", queue}, {"operation", "Dequeue"}});
        }
        return result;
    }
};
