window.ALGO_DATA = {
    bubble: {
        title: "Bubble Sort",
        complexity: { time: "O(N²)", space: "O(1)", stable: "Yes", inplace: "Yes" },
        howItWorks: `
            <p>Bubble Sort repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.</p>
            <ol>
                <li>Start at the beginning of the array.</li>
                <li>Compare the first two elements. If the first is greater than the second, swap them.</li>
                <li>Move to the next pair and repeat until the end of the array.</li>
                <li>The largest element "bubbles" up to the last position.</li>
                <li>Repeat the process for the remaining elements until no swaps are needed.</li>
            </ol>
        `,
        code: `void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break; 
    }
}`,
        applications: [
            "Educational purposes to introduce sorting algorithms.",
            "Sorting extremely small datasets.",
            "Detecting if an array is already sorted (using the optimized version)."
        ],
        interview: [
            { q: "What is the best-case time complexity?", a: "O(N) when the array is already sorted, provided the algorithm is optimized to stop if no swaps occur during a pass." },
            { q: "Is Bubble Sort stable?", a: "Yes. It only swaps strictly greater elements, preserving the relative order of equal elements." },
            { q: "Why is it rarely used in practice?", a: "Its O(N²) average and worst-case time complexity makes it highly inefficient for large datasets compared to algorithms like Quick Sort or Merge Sort." }
        ]
    },
    selection: {
        title: "Selection Sort",
        complexity: { time: "O(N²)", space: "O(1)", stable: "No", inplace: "Yes" },
        howItWorks: `
            <p>Selection Sort divides the array into a sorted and an unsorted part. It repeatedly selects the smallest element from the unsorted part and swaps it with the first unsorted element.</p>
            <ol>
                <li>Set the first element as the minimum.</li>
                <li>Iterate through the rest of the array to find the actual minimum.</li>
                <li>Swap the found minimum with the first element.</li>
                <li>Move the boundary of the sorted part one element to the right.</li>
                <li>Repeat until the array is fully sorted.</li>
            </ol>
        `,
        code: `void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int min_idx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }
        if (min_idx != i) {
            swap(arr[i], arr[min_idx]);
        }
    }
}`,
        applications: [
            "Situations where memory write operations are costly (it performs at most O(N) swaps).",
            "Sorting small arrays.",
            "Systems with extremely limited memory."
        ],
        interview: [
            { q: "Is Selection Sort stable?", a: "No. Swapping the minimum element into its correct position can disrupt the relative order of equal elements." },
            { q: "How many swaps does it perform?", a: "At most N-1 swaps, which is a key advantage if swapping is a very expensive operation." },
            { q: "Does its performance depend on the initial order?", a: "No, the time complexity is always O(N²) regardless of whether the array is sorted, reverse sorted, or random." }
        ]
    },
    insertion: {
        title: "Insertion Sort",
        complexity: { time: "O(N²)", space: "O(1)", stable: "Yes", inplace: "Yes" },
        howItWorks: `
            <p>Insertion sort builds the final sorted array one item at a time. It works similarly to sorting playing cards in your hands.</p>
            <ol>
                <li>Assume the first element is already sorted.</li>
                <li>Take the next element and store it as the 'key'.</li>
                <li>Compare the key with elements in the sorted part (right to left).</li>
                <li>Shift elements that are greater than the key one position to the right.</li>
                <li>Insert the key into the correct position.</li>
                <li>Repeat for all elements.</li>
            </ol>
        `,
        code: `void insertionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        arr[j + 1] = key;
    }
}`,
        applications: [
            "Sorting small arrays efficiently.",
            "Sorting partially sorted data (adaptive).",
            "Used as a subroutine in advanced algorithms like Timsort and Introsort."
        ],
        interview: [
            { q: "What makes Insertion Sort 'adaptive'?", a: "Its time complexity improves to O(N) if the array is already mostly sorted, because it breaks out of the inner loop early." },
            { q: "How does it compare to Selection Sort?", a: "Insertion Sort is generally faster on average and adaptive, making it vastly superior for partially sorted data. It is also stable." },
            { q: "Is it an in-place algorithm?", a: "Yes, it only requires O(1) auxiliary space." }
        ]
    },
    merge: {
        title: "Merge Sort",
        complexity: { time: "O(N log N)", space: "O(N)", stable: "Yes", inplace: "No" },
        howItWorks: `
            <p>Merge Sort is a Divide and Conquer algorithm. It divides the input array into two halves, calls itself for the two halves, and then merges the two sorted halves.</p>
            <ol>
                <li><strong>Divide:</strong> Find the midpoint to divide the array into two halves.</li>
                <li><strong>Conquer:</strong> Recursively sort the two halves.</li>
                <li><strong>Combine:</strong> Merge the two sorted halves back into a single sorted array.</li>
                <li>The recursion bottoms out when the array size is 1 (which is inherently sorted).</li>
            </ol>
        `,
        code: `void merge(vector<int>& arr, int left, int mid, int right) {
    vector<int> L(arr.begin() + left, arr.begin() + mid + 1);
    vector<int> R(arr.begin() + mid + 1, arr.begin() + right + 1);
    
    int i = 0, j = 0, k = left;
    while (i < L.size() && j < R.size()) {
        if (L[i] <= R[j]) arr[k++] = L[i++];
        else arr[k++] = R[j++];
    }
    while (i < L.size()) arr[k++] = L[i++];
    while (j < R.size()) arr[k++] = R[j++];
}

void mergeSort(vector<int>& arr, int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(arr, left, mid, right);
}`,
        applications: [
            "Sorting linked lists in O(N log N) time without extra space.",
            "External sorting (sorting data too large to fit in RAM).",
            "Inversion counting problems."
        ],
        interview: [
            { q: "Why is Merge Sort preferred for Linked Lists?", a: "Unlike arrays, elements in linked lists can be inserted in the middle in O(1) time. Thus, the merge operation can be implemented without extra space." },
            { q: "What is its space complexity?", a: "O(N) because of the temporary arrays used during the merge step." },
            { q: "Is Merge Sort stable?", a: "Yes, the standard implementation is stable as long as the merge step favors the left array for equal elements." }
        ]
    },
    quicksort: {
        title: "Quick Sort",
        complexity: { time: "O(N log N)", space: "O(log N)", stable: "No", inplace: "Yes" },
        howItWorks: `
            <p>Quick Sort is a Divide and Conquer algorithm. It picks an element as a pivot and partitions the given array around the picked pivot.</p>
            <ol>
                <li>Choose a pivot (commonly the last element).</li>
                <li>Partition the array: move all elements smaller than the pivot to its left, and larger elements to its right.</li>
                <li>The pivot is now in its correct sorted position.</li>
                <li>Recursively apply the above steps to the left and right sub-arrays.</li>
            </ol>
        `,
        code: `int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
        applications: [
            "Commercial computing (often the default sorting library implementation, e.g., C++ std::sort).",
            "Information search algorithms.",
            "Systems where in-place sorting is heavily preferred over stability."
        ],
        interview: [
            { q: "When does the worst-case O(N²) occur?", a: "When the array is already sorted (or reverse sorted) and the last element is always chosen as the pivot. This can be mitigated using a randomized pivot." },
            { q: "Why is Quick Sort often faster than Merge Sort in practice?", a: "It has excellent cache locality and lower constant factors, operating entirely in-place." },
            { q: "Is Quick Sort stable?", a: "No. The partitioning step swaps non-adjacent elements, which can change the relative order of equal elements." }
        ]
    },
    heapsort: {
        title: "Heap Sort",
        complexity: { time: "O(N log N)", space: "O(1)", stable: "No", inplace: "Yes" },
        howItWorks: `
            <p>Heap Sort uses a binary heap data structure to sort elements.</p>
            <ol>
                <li>Build a Max-Heap from the unsorted array.</li>
                <li>The largest item is stored at the root of the heap.</li>
                <li>Swap the root with the last item of the heap.</li>
                <li>Reduce the size of the heap by 1.</li>
                <li>Heapify the root of the tree to ensure the max-heap property is maintained.</li>
                <li>Repeat steps 2-5 until the heap is empty.</li>
            </ol>
        `,
        code: `void heapify(vector<int>& arr, int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;

    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(vector<int>& arr) {
    int n = arr.size();
    
    
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    
    for (int i = n - 1; i > 0; i--) {
        swap(arr[0], arr[i]);
        heapify(arr, i, 0);
    }
}`,
        applications: [
            "Systems concerned with security and worst-case bounds (like Linux kernel).",
            "Priority Queues implementation.",
            "Finding the Kth largest/smallest element."
        ],
        interview: [
            { q: "How does Heap Sort compare to Quick Sort?", a: "Heap Sort has a strictly O(N log N) worst-case time complexity, whereas Quick Sort can degrade to O(N²). However, Quick Sort is usually faster in practice due to better cache locality." },
            { q: "Is it an in-place algorithm?", a: "Yes, it only requires O(1) auxiliary space as the array itself is used to represent the heap." },
            { q: "Is Heap Sort stable?", a: "No, operations within the heap can disrupt the relative order of equal elements." }
        ]
    },
    linear: {
        title: "Linear Search",
        complexity: { time: "O(N)", space: "O(1)" },
        howItWorks: `
            <p>Linear search sequentially checks each element of the list until a match is found or the whole list has been searched.</p>
            <ol>
                <li>Start from the leftmost element of the array.</li>
                <li>Compare the current element with the target value.</li>
                <li>If they match, return the current index.</li>
                <li>If not, move to the next element.</li>
                <li>If the end of the array is reached and no match is found, return -1 (not found).</li>
            </ol>
        `,
        code: `int linearSearch(vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) {
            return i; 
        }
    }
    return -1; 
}`,
        applications: [
            "Searching in small unsorted arrays.",
            "Finding an element in a linked list.",
            "When the array is constantly changing, making sorting it for binary search impractical."
        ],
        interview: [
            { q: "What is the best-case time complexity?", a: "O(1), which occurs if the target is the very first element in the array." },
            { q: "Does Linear Search require a sorted array?", a: "No, it works on both sorted and unsorted arrays, which is its main advantage over Binary Search." },
            { q: "How can you optimize Linear Search?", a: "You can optimize it slightly using a technique called 'loop unrolling' or by placing a sentinel value at the end of the array to eliminate the bounds check in the loop." }
        ]
    },
    binary: {
        title: "Binary Search",
        complexity: { time: "O(log N)", space: "O(1)" },
        howItWorks: `
            <p>Binary Search finds the position of a target value within a <strong>sorted</strong> array. It works by repeatedly dividing the search interval in half.</p>
            <ol>
                <li>Compare the target value with the middle element of the array.</li>
                <li>If they are equal, the search is successful.</li>
                <li>If the target is less than the middle element, narrow the interval to the lower half.</li>
                <li>If the target is greater than the middle element, narrow the interval to the upper half.</li>
                <li>Repeat until the target is found or the interval is empty.</li>
            </ol>
        `,
        code: `int binarySearch(vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size() - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        
        if (arr[mid] == target)
            return mid;

        
        if (arr[mid] < target)
            left = mid + 1;

        
        else
            right = mid - 1;
    }

    return -1; 
}`,
        applications: [
            "Searching in large, sorted datasets like databases.",
            "Finding the index of the first or last occurrence of an element.",
            "Solving complex algorithmic problems like 'finding the square root' or 'capacity to ship packages'."
        ],
        interview: [
            { q: "Why use `left + (right - left) / 2` instead of `(left + right) / 2`?", a: "To prevent integer overflow. If `left` and `right` are large positive integers, their sum might exceed the maximum value that an integer can store." },
            { q: "What is the space complexity?", a: "The iterative version uses O(1) space. However, a recursive implementation would use O(log N) space due to the call stack." },
            { q: "Can Binary Search be used on a Linked List?", a: "Technically yes, but finding the middle element of a linked list takes O(N) time, destroying the O(log N) performance advantage." }
        ]
    }
};
window.ALGO_DATA.array_traverse = {
    title: "Array Traversal",
    complexity: { time: "O(N)", space: "O(1)" },
    howItWorks: "<p>Traversal involves visiting every element in the array exactly once. It is the most fundamental array operation.</p>",
    code: "void traverse(vector<int>& arr) {\n  for(int i = 0; i < arr.size(); i++) {\n    cout << arr[i] << \" \";\n  }\n}",
    applications: ["Printing array elements", "Summing elements", "Finding max/min"],
    interview: [{q: "Can you traverse backwards?", a: "Yes, start the loop from size-1 down to 0."}]
};
window.ALGO_DATA.array_insert = {
    title: "Array Insertion",
    complexity: { time: "O(N)", space: "O(1)" },
    howItWorks: "<p>To insert an element at a specific index, all subsequent elements must be shifted one position to the right to make space.</p>",
    code: "void insert(vector<int>& arr, int idx, int val) {\n  arr.push_back(0);\n  for(int i = arr.size() - 1; i > idx; i--) {\n    arr[i] = arr[i-1];\n  }\n  arr[idx] = val;\n}",
    applications: ["Maintaining an ordered list", "Dynamic arrays"],
    interview: [{q: "What is the best case time complexity?", a: "O(1) if inserting at the very end."}]
};
window.ALGO_DATA.array_delete = {
    title: "Array Deletion",
    complexity: { time: "O(N)", space: "O(1)" },
    howItWorks: "<p>To delete an element at a specific index, all subsequent elements must be shifted one position to the left to fill the gap.</p>",
    code: "void remove(vector<int>& arr, int idx) {\n  for(int i = idx; i < arr.size() - 1; i++) {\n    arr[i] = arr[i+1];\n  }\n  arr.pop_back();\n}",
    applications: ["Removing invalid data", "Queue simulation"],
    interview: [{q: "How to delete in O(1) if order doesn't matter?", a: "Swap the element with the last element and then pop the last element."}]
};
window.ALGO_DATA.array_twopointers = {
    title: "Two Pointers",
    complexity: { time: "O(N)", space: "O(1)" },
    howItWorks: "<p>Uses two indices (usually at the start and end) moving towards each other to solve problems efficiently without extra space.</p>",
    code: "void reverseArray(vector<int>& arr) {\n  int left = 0, right = arr.size() - 1;\n  while(left < right) {\n    swap(arr[left], arr[right]);\n    left++; right--;\n  }\n}",
    applications: ["Reversing arrays", "Finding pairs in sorted arrays (Two Sum)", "Palindrome checking"],
    interview: [{q: "Why is it better than a nested loop?", a: "It reduces O(N^2) time complexity to O(N) by traversing the array simultaneously from both ends."}]
};
window.ALGO_DATA.ll_insert = {
    title: "Linked List Insertion",
    complexity: { time: "O(N)", space: "O(1)" },
    howItWorks: "<p>To insert at the end of a singly linked list, we traverse from the head to the last node (where next is NULL) and attach the new node.</p>",
    code: "void insertEnd(Node*& head, int val) {\n  Node* newNode = new Node{val, nullptr};\n  if(!head) { head = newNode; return; }\n  Node* curr = head;\n  while(curr->next) curr = curr->next;\n  curr->next = newNode;\n}",
    applications: ["Dynamic data storage", "Implementing Stacks & Queues"],
    interview: [{q: "How to insert at the beginning in O(1)?", a: "newNode->next = head; head = newNode;"}]
};
window.ALGO_DATA.ll_reverse = {
    title: "Linked List Reversal",
    complexity: { time: "O(N)", space: "O(1)" },
    howItWorks: "<p>Reversing involves changing the 'next' pointer of each node to point to its previous node. We use three pointers: prev, curr, and next.</p>",
    code: "void reverse(Node*& head) {\n  Node* prev = nullptr;\n  Node* curr = head;\n  while(curr) {\n    Node* nextNode = curr->next;\n    curr->next = prev;\n    prev = curr;\n    curr = nextNode;\n  }\n  head = prev;\n}",
    applications: ["Solving advanced list problems", "Reordering data without moving values"],
    interview: [{q: "Can this be done recursively?", a: "Yes, but it takes O(N) space on the call stack."}]
};

window.ALGO_DATA.tree_bst = {
    title: "Binary Search Tree",
    complexity: { time: "O(log N)", space: "O(N)" },
    howItWorks: "<p>A Binary Search Tree (BST) maintains the strict property that left children are strictly smaller than the parent, and right children are strictly larger. <br><br><b>Insertion Process:</b><br>1. Compare the new value with the root node.<br>2. If it's smaller, navigate down to the left child. If it's larger, navigate down to the right child.<br>3. Repeat this process until you reach an empty spot (NULL pointer).<br>4. Insert the new node at this empty spot.<br><br>Because every step eliminates half the tree from consideration, searching and insertion typically run in O(log N) time. However, if values are inserted in sorted order, the tree becomes a linked list, degrading performance to O(N).</p>",
    code: "struct Node {\n  int val;\n  Node* left;\n  Node* right;\n  Node(int v) : val(v), left(nullptr), right(nullptr) {}\n};\n\nNode* insert(Node* root, int val) {\n  if(!root) return new Node(val);\n  if(val < root->val)\n    root->left = insert(root->left, val);\n  else if(val > root->val)\n    root->right = insert(root->right, val);\n  return root;\n}",
    applications: ["Databases", "Symbol tables", "Priority queues"],
    interview: [
        {q: "Worst case insertion?", a: "O(N) if the tree is skewed."},
        {q: "How to traverse a BST in sorted order?", a: "Use In-order traversal (Left, Root, Right)."}
    ]
};
window.ALGO_DATA.graph_bfs = {
    title: "Graph BFS Traversal",
    complexity: { time: "O(V + E)", space: "O(V)" },
    howItWorks: "<p>Breadth-First Search (BFS) is a fundamental traversal algorithm that explores the graph level by level.<br><br><b>Execution Process:</b><br>1. Start by pushing the source node into a Queue and marking it as 'Visited'.<br>2. While the Queue is not empty, dequeue the front node.<br>3. Inspect all adjacent neighbors of the dequeued node.<br>4. For every neighbor that has not yet been visited, mark it as visited and enqueue it.<br>5. Repeat until the Queue is empty.<br><br>This guarantees that we visit all nodes at distance 1 from the source before any nodes at distance 2. This property makes BFS ideal for finding the shortest path in unweighted networks.</p>",
    code: "void bfs(vector<vector<int>>& adj, int start) {\n  vector<bool> visited(adj.size(), false);\n  queue<int> q;\n\n  q.push(start);\n  visited[start] = true;\n\n  while(!q.empty()) {\n    int u = q.front();\n    q.pop();\n    cout << u << \" \";\n\n    for(int v : adj[u]) {\n      if(!visited[v]) {\n        visited[v] = true;\n        q.push(v);\n      }\n    }\n  }\n}",
    applications: ["Shortest path in unweighted graphs", "Web crawling", "Social network friends-of-friends finding"],
    interview: [
        {q: "Difference between BFS and DFS?", a: "BFS uses a Queue (level-by-level), DFS uses a Stack (depth-first)."},
        {q: "How do you track distance?", a: "Instead of a boolean 'visited' array, use an integer 'distance' array initialized to -1. Set dist[v] = dist[u] + 1."}
    ]
};
