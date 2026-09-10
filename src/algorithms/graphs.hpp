#pragma once
#include <vector>
#include <string>
#include <queue>
#include <set>
#define JSON_HAS_CPP_14 1
#include "../../include/json.hpp"

using json = nlohmann::json;

struct GraphNode {
    int id;
    int x;
    int y;
};

struct GraphEdge {
    int u;
    int v;
};

struct GraphStep {
    std::vector<GraphNode> nodes;
    std::vector<GraphEdge> edges;
    int current_node;
    std::vector<int> queue_state;
    std::set<int> visited;
    std::string operation;

    json to_json() const {
        json j_nodes = json::array();
        for (const auto& n : nodes) j_nodes.push_back({{"id", n.id}, {"x", n.x}, {"y", n.y}});
        
        json j_edges = json::array();
        for (const auto& e : edges) j_edges.push_back({{"u", e.u}, {"v", e.v}});

        return json{
            {"nodes", j_nodes},
            {"edges", j_edges},
            {"current", current_node},
            {"queue", queue_state},
            {"visited", visited},
            {"operation", operation}
        };
    }
};

class GraphVisualizer {
public:
    static json bfs() {
        json result;
        result["algorithm"] = "Breadth-First Search";
        result["time_complexity"] = "O(V + E)";
        result["space_complexity"] = "O(V)";
        result["steps"] = json::array();

        // Fixed simple graph for visualizer
        std::vector<GraphNode> nodes = {
            {0, 20, 50}, {1, 50, 20}, {2, 50, 80}, {3, 80, 50}
        };
        std::vector<GraphEdge> edges = {
            {0, 1}, {0, 2}, {1, 3}, {2, 3}
        };
        std::vector<std::vector<int>> adj = {{1, 2}, {0, 3}, {0, 3}, {1, 2}};

        std::queue<int> q;
        std::set<int> visited;
        std::vector<int> q_state;

        auto save_step = [&](int curr, std::string op) {
            result["steps"].push_back(GraphStep{nodes, edges, curr, q_state, visited, op}.to_json());
        };

        q.push(0);
        visited.insert(0);
        q_state.push_back(0);
        save_step(0, "Start at Node 0, Enqueue 0");

        while (!q.empty()) {
            int u = q.front();
            q.pop();
            q_state.erase(q_state.begin());
            save_step(u, "Dequeue Node " + std::to_string(u) + " and visit");

            for (int v : adj[u]) {
                save_step(u, "Checking adjacent Node " + std::to_string(v));
                if (visited.find(v) == visited.end()) {
                    visited.insert(v);
                    q.push(v);
                    q_state.push_back(v);
                    save_step(v, "Node " + std::to_string(v) + " unvisited. Enqueue.");
                } else {
                    save_step(v, "Node " + std::to_string(v) + " already visited.");
                }
            }
        }

        save_step(-1, "BFS Complete");
        return result;
    }
};
