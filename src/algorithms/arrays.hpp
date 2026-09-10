#pragma once
#include <vector>
#include <string>
#define JSON_HAS_CPP_14 1
#include "../../include/json.hpp"

using json = nlohmann::json;

struct ArrayStep {
    std::vector<int> array;
    int current_idx;
    int secondary_idx; // for two pointers
    std::string operation;

    json to_json() const {
        return json{
            {"array", array},
            {"current", current_idx},
            {"secondary", secondary_idx},
            {"operation", operation}
        };
    }
};

class ArrayVisualizer {
public:
    static json traverse(std::vector<int> arr) {
        json result;
        result["algorithm"] = "Array Traversal";
        result["time_complexity"] = "O(N)";
        result["space_complexity"] = "O(1)";
        result["steps"] = json::array();

        for (int i = 0; i < arr.size(); ++i) {
            result["steps"].push_back(ArrayStep{arr, i, -1, "Traversing index " + std::to_string(i)}.to_json());
        }
        
        result["steps"].push_back(ArrayStep{arr, -1, -1, "Traversal Complete"}.to_json());
        return result;
    }

    static json insert(std::vector<int> arr, int value, int index) {
        json result;
        result["algorithm"] = "Array Insertion";
        result["time_complexity"] = "O(N)";
        result["space_complexity"] = "O(1)";
        result["steps"] = json::array();

        if (index < 0 || index > arr.size()) index = arr.size();

        result["steps"].push_back(ArrayStep{arr, -1, -1, "Initial Array"}.to_json());

        arr.push_back(0); // Make space
        
        for (int i = arr.size() - 1; i > index; --i) {
            arr[i] = arr[i - 1];
            result["steps"].push_back(ArrayStep{arr, i, i - 1, "Shifting element right"}.to_json());
        }

        arr[index] = value;
        result["steps"].push_back(ArrayStep{arr, index, -1, "Inserted value " + std::to_string(value) + " at index " + std::to_string(index)}.to_json());

        return result;
    }

    static json remove(std::vector<int> arr, int index) {
        json result;
        result["algorithm"] = "Array Deletion";
        result["time_complexity"] = "O(N)";
        result["space_complexity"] = "O(1)";
        result["steps"] = json::array();

        if (index < 0 || index >= arr.size() || arr.empty()) {
            result["steps"].push_back(ArrayStep{arr, -1, -1, "Invalid Index"}.to_json());
            return result;
        }

        result["steps"].push_back(ArrayStep{arr, index, -1, "Found element to delete"}.to_json());

        for (int i = index; i < arr.size() - 1; ++i) {
            arr[i] = arr[i + 1];
            result["steps"].push_back(ArrayStep{arr, i, i + 1, "Shifting element left"}.to_json());
        }

        arr.pop_back();
        result["steps"].push_back(ArrayStep{arr, -1, -1, "Deletion Complete"}.to_json());

        return result;
    }

    static json twoPointers(std::vector<int> arr) {
        json result;
        result["algorithm"] = "Two Pointers (Reverse)";
        result["time_complexity"] = "O(N)";
        result["space_complexity"] = "O(1)";
        result["steps"] = json::array();

        int left = 0;
        int right = arr.size() - 1;

        while (left < right) {
            result["steps"].push_back(ArrayStep{arr, left, right, "Comparing pointers"}.to_json());
            std::swap(arr[left], arr[right]);
            result["steps"].push_back(ArrayStep{arr, left, right, "Swapped values"}.to_json());
            left++;
            right--;
        }

        result["steps"].push_back(ArrayStep{arr, -1, -1, "Two Pointers Complete"}.to_json());
        return result;
    }
};
