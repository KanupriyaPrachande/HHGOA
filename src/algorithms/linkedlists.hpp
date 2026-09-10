#pragma once
#include <vector>
#include <string>
#define JSON_HAS_CPP_14 1
#include "../../include/json.hpp"

using json = nlohmann::json;

struct LLNode {
    int id;
    int value;
    int next_id;
};

struct LLStep {
    std::vector<LLNode> nodes;
    int head_id;
    int current_id;
    std::string operation;

    json to_json() const {
        json j_nodes = json::array();
        for (const auto& n : nodes) {
            j_nodes.push_back({{"id", n.id}, {"value", n.value}, {"next", n.next_id}});
        }
        return json{
            {"nodes", j_nodes},
            {"head", head_id},
            {"current", current_id},
            {"operation", operation}
        };
    }
};

class LinkedListVisualizer {
private:
    static std::vector<LLNode> createList(int size, int& head) {
        std::vector<LLNode> nodes;
        for (int i = 0; i < size; ++i) {
            nodes.push_back({i, (i + 1) * 10, (i < size - 1) ? i + 1 : -1});
        }
        head = size > 0 ? 0 : -1;
        return nodes;
    }

public:
    static json insert(int size) {
        json result;
        result["algorithm"] = "LL Insertion";
        result["time_complexity"] = "O(N)";
        result["space_complexity"] = "O(1)";
        result["steps"] = json::array();

        int head;
        auto nodes = createList(size, head);
        result["steps"].push_back(LLStep{nodes, head, -1, "Initial List"}.to_json());

        // Insert at end
        int new_id = size;
        int new_val = 99;
        
        if (head == -1) {
            nodes.push_back({new_id, new_val, -1});
            head = new_id;
            result["steps"].push_back(LLStep{nodes, head, new_id, "Inserted at head"}.to_json());
        } else {
            int curr = head;
            while (nodes[curr].next_id != -1) {
                result["steps"].push_back(LLStep{nodes, head, curr, "Traversing"}.to_json());
                curr = nodes[curr].next_id;
            }
            result["steps"].push_back(LLStep{nodes, head, curr, "Found tail"}.to_json());
            
            nodes.push_back({new_id, new_val, -1});
            nodes[curr].next_id = new_id;
            result["steps"].push_back(LLStep{nodes, head, new_id, "Inserted new node"}.to_json());
        }

        return result;
    }

    static json reverse(int size) {
        json result;
        result["algorithm"] = "LL Reversal";
        result["time_complexity"] = "O(N)";
        result["space_complexity"] = "O(1)";
        result["steps"] = json::array();

        int head;
        auto nodes = createList(size, head);
        result["steps"].push_back(LLStep{nodes, head, -1, "Initial List"}.to_json());

        int prev = -1;
        int curr = head;
        
        while (curr != -1) {
            int next = nodes[curr].next_id;
            result["steps"].push_back(LLStep{nodes, head, curr, "Saving next pointer"}.to_json());
            
            nodes[curr].next_id = prev;
            result["steps"].push_back(LLStep{nodes, head, curr, "Reversing pointer"}.to_json());
            
            prev = curr;
            curr = next;
        }
        head = prev;
        result["steps"].push_back(LLStep{nodes, head, -1, "List reversed"}.to_json());

        return result;
    }
};
