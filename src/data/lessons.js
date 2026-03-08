export const lessons = {
    arrays: {
        id: 'arrays', title: 'Arrays & Strings', icon: '📊', difficulty: 'Beginner',
        description: 'Master array manipulation, two-pointer techniques, and string operations.',
        lessons: [
            {
                id: 'arrays-intro', title: 'Introduction to Arrays', xp: 25,
                theory: `<h2>What is an Array?</h2>
<p>An array is a collection of elements stored at contiguous memory locations. It's the most fundamental data structure in computer science.</p>
<h2>Key Properties</h2>
<ul>
<li><strong>Fixed size</strong> (in most languages) — defined at creation</li>
<li><strong>Random access</strong> — O(1) access by index</li>
<li><strong>Contiguous memory</strong> — elements stored side by side</li>
</ul>
<h2>Common Operations</h2>
<ul>
<li>Access: O(1)</li>
<li>Search: O(n)</li>
<li>Insert/Delete at end: O(1) amortized</li>
<li>Insert/Delete at middle: O(n)</li>
</ul>`,
                code: `<span class="comment">// Creating and manipulating arrays</span>
<span class="keyword">const</span> <span class="function">numbers</span> = [<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>, <span class="number">4</span>, <span class="number">5</span>];

<span class="comment">// Access by index - O(1)</span>
console.<span class="function">log</span>(numbers[<span class="number">0</span>]); <span class="comment">// 1</span>
console.<span class="function">log</span>(numbers[<span class="number">4</span>]); <span class="comment">// 5</span>

<span class="comment">// Push to end - O(1) amortized</span>
numbers.<span class="function">push</span>(<span class="number">6</span>);

<span class="comment">// Find an element - O(n)</span>
<span class="keyword">const</span> idx = numbers.<span class="function">indexOf</span>(<span class="number">3</span>); <span class="comment">// 2</span>

<span class="comment">// Remove from middle - O(n)</span>
numbers.<span class="function">splice</span>(<span class="number">2</span>, <span class="number">1</span>); <span class="comment">// removes 3</span>`,
                quiz: [
                    { q: 'What is the time complexity of accessing an element by index in an array?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], answer: 1 },
                    { q: 'What happens when you insert an element in the middle of an array?', options: ['Nothing changes', 'All elements shift right', 'Only the last element moves', 'The array doubles in size'], answer: 1 },
                    { q: 'Arrays store elements in:', options: ['Random memory locations', 'A linked structure', 'Contiguous memory locations', 'A tree structure'], answer: 2 },
                ]
            },
            {
                id: 'two-pointers', title: 'Two Pointer Technique', xp: 35,
                theory: `<h2>Two Pointer Technique</h2>
<p>The two-pointer technique uses two references that move through the data structure to solve problems efficiently, often reducing O(n²) to O(n).</p>
<h2>When to Use</h2>
<ul>
<li>Searching pairs in a sorted array</li>
<li>Removing duplicates in-place</li>
<li>Reversing arrays or strings</li>
<li>Finding subarrays with a given sum</li>
</ul>`,
                code: `<span class="comment">// Two Sum on sorted array</span>
<span class="keyword">function</span> <span class="function">twoSum</span>(arr, target) {
  <span class="keyword">let</span> left = <span class="number">0</span>, right = arr.length - <span class="number">1</span>;

  <span class="keyword">while</span> (left < right) {
    <span class="keyword">const</span> sum = arr[left] + arr[right];
    <span class="keyword">if</span> (sum === target) <span class="keyword">return</span> [left, right];
    <span class="keyword">else if</span> (sum < target) left++;
    <span class="keyword">else</span> right--;
  }
  <span class="keyword">return</span> [<span class="number">-1</span>, <span class="number">-1</span>];
}

<span class="comment">// Example: find pair that sums to 9</span>
<span class="function">twoSum</span>([<span class="number">1</span>,<span class="number">2</span>,<span class="number">4</span>,<span class="number">5</span>,<span class="number">7</span>], <span class="number">9</span>); <span class="comment">// [1, 4]</span>`,
                quiz: [
                    { q: 'Two pointers typically reduce complexity from:', options: ['O(n) to O(1)', 'O(n²) to O(n)', 'O(n) to O(log n)', 'O(2ⁿ) to O(n)'], answer: 1 },
                    { q: 'In a sorted array two-sum, if the sum is too small, which pointer moves?', options: ['Right pointer moves left', 'Left pointer moves right', 'Both move', 'Neither moves'], answer: 1 },
                ]
            },
            {
                id: 'sliding-window', title: 'Sliding Window', xp: 40,
                theory: `<h2>Sliding Window</h2><p>The sliding window technique maintains a window of elements and slides it across the array to solve subarray/substring problems in O(n).</p>`,
                code: `<span class="keyword">function</span> <span class="function">maxSubarraySum</span>(arr, k) {
  <span class="keyword">let</span> maxSum = <span class="number">0</span>, windowSum = <span class="number">0</span>;
  <span class="keyword">for</span> (<span class="keyword">let</span> i = <span class="number">0</span>; i < k; i++) windowSum += arr[i];
  maxSum = windowSum;
  <span class="keyword">for</span> (<span class="keyword">let</span> i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    maxSum = Math.<span class="function">max</span>(maxSum, windowSum);
  }
  <span class="keyword">return</span> maxSum;
}`,
                quiz: [
                    { q: 'The sliding window technique is best for:', options: ['Sorting arrays', 'Finding contiguous subarrays', 'Binary search', 'Graph traversal'], answer: 1 },
                ]
            },
        ]
    },
    'linked-lists': {
        id: 'linked-lists', title: 'Linked Lists', icon: '🔗', difficulty: 'Beginner',
        description: 'Learn singly and doubly linked lists, traversal, insertion, and deletion.',
        lessons: [
            {
                id: 'll-intro', title: 'Introduction to Linked Lists', xp: 25,
                theory: `<h2>What is a Linked List?</h2><p>A linked list is a linear data structure where elements are stored in nodes, each pointing to the next node.</p><h2>Types</h2><ul><li>Singly Linked List</li><li>Doubly Linked List</li><li>Circular Linked List</li></ul>`,
                code: `<span class="keyword">class</span> <span class="function">Node</span> {
  <span class="function">constructor</span>(val) {
    <span class="keyword">this</span>.val = val;
    <span class="keyword">this</span>.next = <span class="keyword">null</span>;
  }
}
<span class="keyword">class</span> <span class="function">LinkedList</span> {
  <span class="function">constructor</span>() { <span class="keyword">this</span>.head = <span class="keyword">null</span>; }
  <span class="function">append</span>(val) {
    <span class="keyword">if</span> (!<span class="keyword">this</span>.head) { <span class="keyword">this</span>.head = <span class="keyword">new</span> <span class="function">Node</span>(val); <span class="keyword">return</span>; }
    <span class="keyword">let</span> curr = <span class="keyword">this</span>.head;
    <span class="keyword">while</span> (curr.next) curr = curr.next;
    curr.next = <span class="keyword">new</span> <span class="function">Node</span>(val);
  }
}`,
                quiz: [
                    { q: 'What is the time complexity of accessing the nth element in a linked list?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], answer: 1 },
                    { q: 'What does each node in a singly linked list contain?', options: ['Only a value', 'A value and pointer to next', 'Pointers to next and previous', 'A value and an index'], answer: 1 },
                ]
            },
        ]
    },
    sorting: {
        id: 'sorting', title: 'Sorting Algorithms', icon: '📈', difficulty: 'Intermediate',
        description: 'Explore bubble sort, merge sort, quick sort, and their trade-offs.',
        lessons: [
            {
                id: 'sort-intro', title: 'Sorting Fundamentals', xp: 30,
                theory: `<h2>Why Sorting Matters</h2><p>Sorting is a fundamental operation that enables efficient searching, data organization, and many algorithmic optimizations.</p>`,
                code: `<span class="comment">// Bubble Sort - O(n²)</span>
<span class="keyword">function</span> <span class="function">bubbleSort</span>(arr) {
  <span class="keyword">for</span> (<span class="keyword">let</span> i = <span class="number">0</span>; i < arr.length; i++)
    <span class="keyword">for</span> (<span class="keyword">let</span> j = <span class="number">0</span>; j < arr.length - i - <span class="number">1</span>; j++)
      <span class="keyword">if</span> (arr[j] > arr[j+<span class="number">1</span>])
        [arr[j], arr[j+<span class="number">1</span>]] = [arr[j+<span class="number">1</span>], arr[j]];
  <span class="keyword">return</span> arr;
}`,
                quiz: [
                    { q: 'What is the best-case time complexity of bubble sort?', options: ['O(n²)', 'O(n)', 'O(n log n)', 'O(1)'], answer: 1 },
                ]
            },
        ]
    },
    trees: {
        id: 'trees', title: 'Trees & BSTs', icon: '🌳', difficulty: 'Intermediate',
        description: 'Dive into binary trees, BSTs, and tree traversal algorithms.',
        lessons: [
            {
                id: 'tree-intro', title: 'Binary Tree Basics', xp: 30,
                theory: `<h2>Binary Trees</h2><p>A tree where each node has at most two children: left and right.</p>`,
                code: `<span class="keyword">class</span> <span class="function">TreeNode</span> {
  <span class="function">constructor</span>(val) {
    <span class="keyword">this</span>.val = val;
    <span class="keyword">this</span>.left = <span class="keyword">null</span>;
    <span class="keyword">this</span>.right = <span class="keyword">null</span>;
  }
}`,
                quiz: [{ q: 'Max nodes at level k of a binary tree?', options: ['k', '2k', '2^k', 'k²'], answer: 2 }]
            },
        ]
    },
    graphs: {
        id: 'graphs', title: 'Graphs', icon: '🕸️', difficulty: 'Advanced',
        description: 'Master graph representations, BFS, DFS, and shortest path algorithms.',
        lessons: [
            {
                id: 'graph-intro', title: 'Graph Representations', xp: 35,
                theory: `<h2>Graphs</h2><p>A graph G = (V, E) consists of vertices and edges connecting them.</p>`,
                code: `<span class="comment">// Adjacency List</span>
<span class="keyword">const</span> graph = {
  A: [<span class="string">'B'</span>, <span class="string">'C'</span>],
  B: [<span class="string">'A'</span>, <span class="string">'D'</span>],
  C: [<span class="string">'A'</span>],
  D: [<span class="string">'B'</span>]
};`,
                quiz: [{ q: 'Space complexity of adjacency matrix?', options: ['O(V)', 'O(E)', 'O(V²)', 'O(V+E)'], answer: 2 }]
            },
        ]
    },
    dp: {
        id: 'dp', title: 'Dynamic Programming', icon: '🧩', difficulty: 'Advanced',
        description: 'Learn memoization, tabulation, and classic DP patterns.',
        lessons: [
            {
                id: 'dp-intro', title: 'DP Fundamentals', xp: 40,
                theory: `<h2>Dynamic Programming</h2><p>DP solves complex problems by breaking them into overlapping subproblems and storing results to avoid redundant computation.</p>`,
                code: `<span class="comment">// Fibonacci with memoization</span>
<span class="keyword">function</span> <span class="function">fib</span>(n, memo = {}) {
  <span class="keyword">if</span> (n <= <span class="number">1</span>) <span class="keyword">return</span> n;
  <span class="keyword">if</span> (memo[n]) <span class="keyword">return</span> memo[n];
  memo[n] = <span class="function">fib</span>(n-<span class="number">1</span>, memo) + <span class="function">fib</span>(n-<span class="number">2</span>, memo);
  <span class="keyword">return</span> memo[n];
}`,
                quiz: [{ q: 'Key property for DP applicability?', options: ['Greedy choice', 'Overlapping subproblems', 'Random access', 'Contiguous memory'], answer: 1 }]
            },
        ]
    },
    'stacks-queues': {
        id: 'stacks-queues', title: 'Stacks & Queues', icon: '📚', difficulty: 'Beginner',
        description: 'Understand LIFO and FIFO data structures and their applications.',
        lessons: [
            {
                id: 'sq-intro', title: 'Stack Basics', xp: 25,
                theory: `<h2>Stacks</h2><p>A stack follows Last-In-First-Out (LIFO). Think of a stack of plates.</p>`,
                code: `<span class="keyword">class</span> <span class="function">Stack</span> {
  <span class="function">constructor</span>() { <span class="keyword">this</span>.items = []; }
  <span class="function">push</span>(item) { <span class="keyword">this</span>.items.<span class="function">push</span>(item); }
  <span class="function">pop</span>() { <span class="keyword">return</span> <span class="keyword">this</span>.items.<span class="function">pop</span>(); }
  <span class="function">peek</span>() { <span class="keyword">return</span> <span class="keyword">this</span>.items[<span class="keyword">this</span>.items.length-<span class="number">1</span>]; }
}`,
                quiz: [{ q: 'Stack follows which principle?', options: ['FIFO', 'LIFO', 'Random', 'Priority'], answer: 1 }]
            },
        ]
    },
    'hash-tables': {
        id: 'hash-tables', title: 'Hash Tables', icon: '#️⃣', difficulty: 'Intermediate',
        description: 'Learn hashing, collision resolution, and hash map implementations.',
        lessons: [
            {
                id: 'ht-intro', title: 'Hash Table Basics', xp: 30,
                theory: `<h2>Hash Tables</h2><p>A hash table stores key-value pairs using a hash function to compute an index into an array of buckets.</p>`,
                code: `<span class="comment">// Using a Map in JavaScript</span>
<span class="keyword">const</span> map = <span class="keyword">new</span> <span class="function">Map</span>();
map.<span class="function">set</span>(<span class="string">'name'</span>, <span class="string">'Alice'</span>);
map.<span class="function">set</span>(<span class="string">'age'</span>, <span class="number">25</span>);
console.<span class="function">log</span>(map.<span class="function">get</span>(<span class="string">'name'</span>)); <span class="comment">// Alice</span>`,
                quiz: [{ q: 'Average time complexity of hash table lookup?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], answer: 1 }]
            },
        ]
    },
};

export const battleQuestions = [
    {
        id: 'bq1', topic: 'Arrays', difficulty: 'Easy', timeLimit: 120,
        title: 'Find Maximum Element',
        description: 'Write a function that finds the maximum element in an array of integers.',
        examples: [
            { input: '[3, 7, 2, 9, 1]', output: '9' },
            { input: '[-1, -5, -2]', output: '-1' },
        ],
        starterCode: 'function findMax(arr) {\n  // Your code here\n  \n}',
        solution: 'function findMax(arr) {\n  let max = arr[0];\n  for (let i = 1; i < arr.length; i++) {\n    if (arr[i] > max) max = arr[i];\n  }\n  return max;\n}',
        testCases: [
            { input: [3, 7, 2, 9, 1], expected: 9 },
            { input: [-1, -5, -2], expected: -1 },
            { input: [42], expected: 42 },
        ]
    },
    {
        id: 'bq2', topic: 'Arrays', difficulty: 'Medium', timeLimit: 180,
        title: 'Two Sum',
        description: 'Given an array of integers and a target, return indices of two numbers that add up to the target.',
        examples: [
            { input: 'arr = [2,7,11,15], target = 9', output: '[0, 1]' },
        ],
        starterCode: 'function twoSum(arr, target) {\n  // Your code here\n  \n}',
        solution: 'function twoSum(arr, target) {\n  const map = {};\n  for (let i = 0; i < arr.length; i++) {\n    const comp = target - arr[i];\n    if (map[comp] !== undefined) return [map[comp], i];\n    map[arr[i]] = i;\n  }\n}',
        testCases: []
    },
    {
        id: 'bq3', topic: 'Strings', difficulty: 'Easy', timeLimit: 120,
        title: 'Reverse a String',
        description: 'Write a function to reverse a given string.',
        examples: [{ input: '"hello"', output: '"olleh"' }],
        starterCode: 'function reverseString(str) {\n  // Your code here\n  \n}',
        solution: 'function reverseString(str) {\n  return str.split("").reverse().join("");\n}',
        testCases: []
    },
    {
        id: 'bq4', topic: 'Sorting', difficulty: 'Medium', timeLimit: 240,
        title: 'Implement Merge Sort',
        description: 'Implement the merge sort algorithm to sort an array of integers in ascending order.',
        examples: [{ input: '[38, 27, 43, 3, 9, 82, 10]', output: '[3, 9, 10, 27, 38, 43, 82]' }],
        starterCode: 'function mergeSort(arr) {\n  // Your code here\n  \n}',
        solution: 'function mergeSort(arr) {\n  if (arr.length <= 1) return arr;\n  const mid = Math.floor(arr.length / 2);\n  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));\n}\nfunction merge(l, r) {\n  const res = [];\n  let i = 0, j = 0;\n  while (i < l.length && j < r.length) res.push(l[i] < r[j] ? l[i++] : r[j++]);\n  return [...res, ...l.slice(i), ...r.slice(j)];\n}',
        testCases: []
    },
];
