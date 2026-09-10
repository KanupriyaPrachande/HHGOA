#pragma once
#include <vector>
#include <string>
#define JSON_HAS_CPP_14 1
#include "../../include/json.hpp"

using json = nlohmann::json;

struct TreeNode {
    int id;
    int value;
    int x; // For visual layout
    int y; // For visual layout
    int parent_id;
};

struct TreeStep {
    std::vector<TreeNode> nodes;
    int current_id;
    std::string operation;

    json to_json() const {
        json j_nodes = json::array();
        for (const auto& n : nodes) {
            j_nodes.push_back({{"id", n.id}, {"value", n.value}, {"x", n.x}, {"y", n.y}, {"parent_id", n.parent_id}});
        }
        return json{
            {"nodes", j_nodes},
            {"current", current_id},
            {"operation", operation}
        };
    }
};

class TreeVisualizer {
public:
    static json buildBST(std::vector<int> values) {
        json result;
        result["algorithm"] = "BST Construction";
        result["time_complexity"] = "O(N log N)";
        result["space_complexity"] = "O(N)";
        result["steps"] = json::array();

        std::vector<TreeNode> nodes;
        int next_id = 0;

        for (int val : values) {
            if (nodes.empty()) {
                nodes.push_back({next_id++, val, 50, 40, -1});
                result["steps"].push_back(TreeStep{nodes, next_id - 1, "Inserted Root: " + std::to_string(val)}.to_json());
                continue;
            }

            int curr_id = 0; // Root is always 0
            int level = 1;
            int x_offset = 25;
            
            while (true) {
                result["steps"].push_back(TreeStep{nodes, curr_id, "Comparing " + std::to_string(val) + " with " + std::to_string(nodes[curr_id].value)}.to_json());
                
                int next_node = -1;
                // Find if left or right child exists
                bool go_left = val < nodes[curr_id].value;
                
                // We need to look for a node whose parent is curr_id and is in the correct direction
                // Since this is a simple mock-up of the visual state, we can just track structure
                for (const auto& n : nodes) {
                    if (n.parent_id == curr_id) {
                        if (go_left && n.x < nodes[curr_id].x) next_node = n.id;
                        if (!go_left && n.x > nodes[curr_id].x) next_node = n.id;
                    }
                }

                if (next_node == -1) {
                    // Insert here
                    int new_x = go_left ? nodes[curr_id].x - x_offset : nodes[curr_id].x + x_offset;
                    int new_y = nodes[curr_id].y + 60;
                    nodes.push_back({next_id++, val, new_x, new_y, curr_id});
                    result["steps"].push_back(TreeStep{nodes, next_id - 1, "Inserted " + std::to_string(val)}.to_json());
                    break;
                } else {
                    curr_id = next_node;
                    level++;
                    x_offset = x_offset / 2;
                    if (x_offset < 5) x_offset = 5;
                }
            }
        }

        result["steps"].push_back(TreeStep{nodes, -1, "BST Construction Complete"}.to_json());
        return result;
    }
};
