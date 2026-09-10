#pragma once
#include <vector>
#include <string>
#define JSON_HAS_CPP_14 1
#include "../../include/json.hpp"

using json = nlohmann::json;

struct SortStep {
    std::vector<int> array;
    std::vector<int> compare;
    std::vector<int> swap;
    std::vector<int> overwrite;

    json to_json() const {
        return json{
            {"array", array},
            {"compare", compare},
            {"swap", swap},
            {"overwrite", overwrite}
        };
    }
};

class SortingVisualizer {
public:
    static json bubbleSort(std::vector<int> arr) {
        json result;
        result["algorithm"] = "Bubble Sort";
        result["time_complexity"] = "O(N^2)";
        result["space_complexity"] = "O(1)";
        result["steps"] = json::array();

        int n = arr.size();
        for (int i = 0; i < n - 1; ++i) {
            bool swapped = false;
            for (int j = 0; j < n - i - 1; ++j) {
                result["steps"].push_back(SortStep{arr, {j, j + 1}, {}, {}}.to_json());
                if (arr[j] > arr[j + 1]) {
                    std::swap(arr[j], arr[j + 1]);
                    result["steps"].push_back(SortStep{arr, {}, {j, j + 1}, {}}.to_json());
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
        result["steps"].push_back(SortStep{arr, {}, {}, {}}.to_json());
        return result;
    }

    static json selectionSort(std::vector<int> arr) {
        json result;
        result["algorithm"] = "Selection Sort";
        result["time_complexity"] = "O(N^2)";
        result["space_complexity"] = "O(1)";
        result["steps"] = json::array();

        int n = arr.size();
        for (int i = 0; i < n - 1; ++i) {
            int min_idx = i;
            for (int j = i + 1; j < n; ++j) {
                result["steps"].push_back(SortStep{arr, {min_idx, j}, {}, {}}.to_json());
                if (arr[j] < arr[min_idx]) {
                    min_idx = j;
                }
            }
            if (min_idx != i) {
                std::swap(arr[i], arr[min_idx]);
                result["steps"].push_back(SortStep{arr, {}, {i, min_idx}, {}}.to_json());
            }
        }
        result["steps"].push_back(SortStep{arr, {}, {}, {}}.to_json());
        return result;
    }

    static json insertionSort(std::vector<int> arr) {
        json result;
        result["algorithm"] = "Insertion Sort";
        result["time_complexity"] = "O(N^2)";
        result["space_complexity"] = "O(1)";
        result["steps"] = json::array();

        int n = arr.size();
        for (int i = 1; i < n; ++i) {
            int key = arr[i];
            int j = i - 1;
            result["steps"].push_back(SortStep{arr, {i, j}, {}, {}}.to_json());
            
            while (j >= 0 && arr[j] > key) {
                result["steps"].push_back(SortStep{arr, {j, j+1}, {}, {}}.to_json());
                arr[j + 1] = arr[j];
                result["steps"].push_back(SortStep{arr, {}, {}, {j+1}}.to_json());
                j = j - 1;
            }
            arr[j + 1] = key;
            result["steps"].push_back(SortStep{arr, {}, {}, {j+1}}.to_json());
        }
        result["steps"].push_back(SortStep{arr, {}, {}, {}}.to_json());
        return result;
    }

    static json quickSort(std::vector<int> arr) {
        json result;
        result["algorithm"] = "Quick Sort";
        result["time_complexity"] = "O(N log N)";
        result["space_complexity"] = "O(log N)";
        result["steps"] = json::array();

        quickSortHelper(arr, 0, arr.size() - 1, result["steps"]);
        
        result["steps"].push_back(SortStep{arr, {}, {}, {}}.to_json());
        return result;
    }

    static json mergeSort(std::vector<int> arr) {
        json result;
        result["algorithm"] = "Merge Sort";
        result["time_complexity"] = "O(N log N)";
        result["space_complexity"] = "O(N)";
        result["steps"] = json::array();

        mergeSortHelper(arr, 0, arr.size() - 1, result["steps"]);
        
        result["steps"].push_back(SortStep{arr, {}, {}, {}}.to_json());
        return result;
    }

    static json heapSort(std::vector<int> arr) {
        json result;
        result["algorithm"] = "Heap Sort";
        result["time_complexity"] = "O(N log N)";
        result["space_complexity"] = "O(1)";
        result["steps"] = json::array();

        int n = arr.size();
        for (int i = n / 2 - 1; i >= 0; i--) {
            heapify(arr, n, i, result["steps"]);
        }

        for (int i = n - 1; i > 0; i--) {
            std::swap(arr[0], arr[i]);
            result["steps"].push_back(SortStep{arr, {}, {0, i}, {}}.to_json());
            heapify(arr, i, 0, result["steps"]);
        }

        result["steps"].push_back(SortStep{arr, {}, {}, {}}.to_json());
        return result;
    }

private:
    static void quickSortHelper(std::vector<int>& arr, int low, int high, json& steps) {
        if (low < high) {
            int pi = partition(arr, low, high, steps);
            quickSortHelper(arr, low, pi - 1, steps);
            quickSortHelper(arr, pi + 1, high, steps);
        }
    }

    static int partition(std::vector<int>& arr, int low, int high, json& steps) {
        int pivot = arr[high];
        int i = low - 1;

        for (int j = low; j <= high - 1; j++) {
            steps.push_back(SortStep{arr, {j, high}, {}, {}}.to_json());
            if (arr[j] < pivot) {
                i++;
                if (i != j) {
                    std::swap(arr[i], arr[j]);
                    steps.push_back(SortStep{arr, {}, {i, j}, {}}.to_json());
                }
            }
        }
        if (i + 1 != high) {
            std::swap(arr[i + 1], arr[high]);
            steps.push_back(SortStep{arr, {}, {i + 1, high}, {}}.to_json());
        }
        return i + 1;
    }

    static void mergeSortHelper(std::vector<int>& arr, int left, int right, json& steps) {
        if (left >= right) return;
        int mid = left + (right - left) / 2;
        mergeSortHelper(arr, left, mid, steps);
        mergeSortHelper(arr, mid + 1, right, steps);
        merge(arr, left, mid, right, steps);
    }

    static void merge(std::vector<int>& arr, int left, int mid, int right, json& steps) {
        std::vector<int> leftArr(arr.begin() + left, arr.begin() + mid + 1);
        std::vector<int> rightArr(arr.begin() + mid + 1, arr.begin() + right + 1);

        int i = 0, j = 0, k = left;
        while (i < leftArr.size() && j < rightArr.size()) {
            steps.push_back(SortStep{arr, {left + i, mid + 1 + j}, {}, {}}.to_json());
            if (leftArr[i] <= rightArr[j]) {
                arr[k] = leftArr[i];
                steps.push_back(SortStep{arr, {}, {}, {k}}.to_json());
                i++;
            } else {
                arr[k] = rightArr[j];
                steps.push_back(SortStep{arr, {}, {}, {k}}.to_json());
                j++;
            }
            k++;
        }
        while (i < leftArr.size()) {
            arr[k] = leftArr[i];
            steps.push_back(SortStep{arr, {}, {}, {k}}.to_json());
            i++;
            k++;
        }
        while (j < rightArr.size()) {
            arr[k] = rightArr[j];
            steps.push_back(SortStep{arr, {}, {}, {k}}.to_json());
            j++;
            k++;
        }
    }

    static void heapify(std::vector<int>& arr, int n, int i, json& steps) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < n) {
            steps.push_back(SortStep{arr, {left, largest}, {}, {}}.to_json());
            if (arr[left] > arr[largest]) largest = left;
        }
        
        if (right < n) {
            steps.push_back(SortStep{arr, {right, largest}, {}, {}}.to_json());
            if (arr[right] > arr[largest]) largest = right;
        }

        if (largest != i) {
            std::swap(arr[i], arr[largest]);
            steps.push_back(SortStep{arr, {}, {i, largest}, {}}.to_json());
            heapify(arr, n, largest, steps);
        }
    }
};
