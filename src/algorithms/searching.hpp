#pragma once
#include <vector>
#include <string>
#include <algorithm>
#include <random>
#define JSON_HAS_CPP_14 1
#include "../../include/json.hpp"

using json = nlohmann::json;

struct SearchStep {
    std::vector<int> array;
    int current_idx;
    int left_idx;
    int right_idx;
    bool found;

    json to_json() const {
        return json{
            {"array", array},
            {"current", current_idx},
            {"left", left_idx},
            {"right", right_idx},
            {"found", found}
        };
    }
};

class SearchingVisualizer {
public:
    static json linearSearch(std::vector<int> arr, int target) {
        json result;
        result["algorithm"] = "Linear Search";
        result["time_complexity"] = "O(N)";
        result["space_complexity"] = "O(1)";
        result["target"] = target;
        result["steps"] = json::array();

        bool found = false;
        for (int i = 0; i < arr.size(); ++i) {
            result["steps"].push_back(SearchStep{arr, i, -1, -1, false}.to_json());
            if (arr[i] == target) {
                result["steps"].push_back(SearchStep{arr, i, -1, -1, true}.to_json());
                found = true;
                break;
            }
        }
        
        result["found"] = found;
        return result;
    }

    static json binarySearch(std::vector<int> arr, int target) {
        json result;
        result["algorithm"] = "Binary Search";
        result["time_complexity"] = "O(log N)";
        result["space_complexity"] = "O(1)";
        
        // Binary search requires a sorted array
        std::sort(arr.begin(), arr.end());
        
        result["target"] = target;
        result["steps"] = json::array();

        int left = 0;
        int right = arr.size() - 1;
        bool found = false;
        
        // Initial state
        result["steps"].push_back(SearchStep{arr, -1, left, right, false}.to_json());

        while (left <= right) {
            int mid = left + (right - left) / 2;
            result["steps"].push_back(SearchStep{arr, mid, left, right, false}.to_json());

            if (arr[mid] == target) {
                result["steps"].push_back(SearchStep{arr, mid, left, right, true}.to_json());
                found = true;
                break;
            }
            
            if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
            if (left <= right) {
                result["steps"].push_back(SearchStep{arr, -1, left, right, false}.to_json());
            }
        }

        result["found"] = found;
        return result;
    }
};
