export interface ProblemLevelDetail {
  title: string;
  category: string;
  constraints: string[];
  examples: Array<{ input: string; output: string }>;
  testCases: Array<{ id: string; input: string; expected: string }>;
  timeComplexity: string;
  spaceComplexity: string;
}

export const PROBLEM_LEVELS: Record<string, Record<'Easy' | 'Medium' | 'Hard', ProblemLevelDetail>> = {
  p_1: {
    Easy: {
      title: 'Two Sum (Basic Hash Lookup)',
      category: 'Arrays',
      constraints: [
        'Array size N <= 1,000.',
        'Elements range from -10^5 to 10^5.',
        'Solution fits in standard O(N^2) simple nested loops.'
      ],
      examples: [
        { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]' },
        { input: 'nums = [3, 2, 4], target = 6', output: '[1, 2]' }
      ],
      testCases: [
        { id: 'p1_tc1', input: 'nums = [2, 7, 11, 15], target = 9', expected: '[0, 1]' },
        { id: 'p1_tc2', input: 'nums = [3, 2, 4], target = 6', expected: '[1, 2]' },
        { id: 'p1_tc3', input: 'nums = [3, 3], target = 6', expected: '[0, 1]' }
      ],
      timeComplexity: 'O(N^2) worst',
      spaceComplexity: 'O(1) auxiliary'
    },
    Medium: {
      title: 'Two Sum II (Two Pointer - Sorted)',
      category: 'Arrays',
      constraints: [
        'Array size N <= 100,000.',
        'Input integers are guaranteed sorted in non-decreasing order.',
        'Constant space limit: O(1) auxiliary heap memory.'
      ],
      examples: [
        { input: 'numbers = [2, 7, 11, 15], target = 9', output: '[1, 2]' },
        { input: 'numbers = [-1, 0], target = -1', output: '[1, 2]' }
      ],
      testCases: [
        { id: 'p1_m_tc1', input: 'numbers = [2, 7, 11, 15], target = 9', expected: '[1, 2]' },
        { id: 'p1_m_tc2', input: 'numbers = [2, 3, 4], target = 6', expected: '[1, 3]' },
        { id: 'p1_m_tc3', input: 'numbers = [-1, 0], target = -1', expected: '[1, 2]' }
      ],
      timeComplexity: 'O(N) single scan',
      spaceComplexity: 'O(1) optimized'
    },
    Hard: {
      title: 'Two Sum III (Append-Only Data Streams)',
      category: 'Arrays',
      constraints: [
        'Dynamic streaming: numbers are loaded successively over dynamic network sockets.',
        'Query frequency: Up to 10^6 incoming search requests.',
        'Memory allocation bucket: 128 MB RAM max.'
      ],
      examples: [
        { input: 'add(3), add(5), find(8)', output: 'true' },
        { input: 'add(4), find(9)', output: 'false' }
      ],
      testCases: [
        { id: 'p1_h_tc1', input: 'add(5), add(3), find(11)', expected: 'false' },
        { id: 'p1_h_tc2', input: 'find(8)', expected: 'true' },
        { id: 'p1_h_tc3', input: 'add(10), find(15)', expected: 'true' }
      ],
      timeComplexity: 'O(1) push, O(N) search',
      spaceComplexity: 'O(N) stream buffer'
    }
  },
  p_2: {
    Easy: {
      title: 'Search in Sorted Array (Binary Search)',
      category: 'Binary Search',
      constraints: [
        'Plain sorted array without any rotation boundary.',
        'Array size N <= 10,000.',
        'Elements are unique integers.'
      ],
      examples: [
        { input: 'nums = [1, 3, 5, 7, 9], target = 3', output: '1' },
        { input: 'nums = [1, 3, 5, 7, 9], target = 8', output: '-1' }
      ],
      testCases: [
        { id: 'p2_tc1', input: 'nums = [1, 3, 5, 7, 9], target = 3', expected: '1' },
        { id: 'p2_tc2', input: 'nums = [2, 4, 6, 8, 10], target = 6', expected: '2' },
        { id: 'p2_tc3', input: 'nums = [1, 5, 12, 19, 45], target = 20', expected: '-1' }
      ],
      timeComplexity: 'O(log N)',
      spaceComplexity: 'O(1) stack'
    },
    Medium: {
      title: 'Search in Rotated Sorted Array (Pivot search)',
      category: 'Binary Search',
      constraints: [
        'Array is rotated around a secret pivot index before searching.',
        'Array size N <= 100,000.',
        'Strict O(log N) runtime boundary.'
      ],
      examples: [
        { input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0', output: '4' },
        { input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 3', output: '-1' }
      ],
      testCases: [
        { id: 'p2_m_tc1', input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0', expected: '4' },
        { id: 'p2_m_tc2', input: 'nums = [11, 13, 2, 5, 7, 9], target = 13', expected: '1' },
        { id: 'p2_m_tc3', input: 'nums = [3, 4, 1, 2], target = 5', expected: '-1' }
      ],
      timeComplexity: 'O(log N)',
      spaceComplexity: 'O(1) constant'
    },
    Hard: {
      title: 'Rotated Sorted Array with Identical Duplicates',
      category: 'Binary Search',
      constraints: [
        'Array contains identical duplicate sequences.',
        'Worst-case O(N) fallback must be gracefully handled.',
        'Determine boolean search outcome rather than precise index.'
      ],
      examples: [
        { input: 'nums = [1, 1, 1, 1, 1, 0, 1, 1], target = 0', output: 'true' },
        { input: 'nums = [2, 5, 6, 0, 0, 1, 2], target = 3', output: 'false' }
      ],
      testCases: [
        { id: 'p2_h_tc1', input: 'nums = [1, 1, 1, 1, 1, 0, 1, 1], target = 0', expected: 'true' },
        { id: 'p2_h_tc2', input: 'nums = [2, 5, 6, 0, 0, 1, 2], target = 3', expected: 'false' },
        { id: 'p2_h_tc3', input: 'nums = [1, 3, 1, 1, 1], target = 3', expected: 'true' }
      ],
      timeComplexity: 'O(N) worst-case',
      spaceComplexity: 'O(1)'
    }
  },
  p_3: {
    Easy: {
      title: 'Longest Substring of lowercase Vowels',
      category: 'Sliding Window',
      constraints: [
        'Analyze only lowercase English vowels ("a", "e", "i", "o", "u").',
        'String length N <= 1000.'
      ],
      examples: [
        { input: 's = "aeoouubcae"', output: '6' },
        { input: 's = "xyz"', output: '0' }
      ],
      testCases: [
        { id: 'p3_tc1', input: 's = "aeoouubcae"', expected: '6' },
        { id: 'p3_tc2', input: 's = "xyz"', expected: '0' },
        { id: 'p3_tc3', input: 's = "eeeee"', expected: '5' }
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)'
    },
    Medium: {
      title: 'Longest Substring without Repeating Characters',
      category: 'Sliding Window',
      constraints: [
        'Contains full ASCII printable chars.',
        'Array length N <= 50,005.',
        'Requires variable sliding window index trackers.'
      ],
      examples: [
        { input: 's = "abcabcbb"', output: '3' },
        { input: 's = "bbbbb"', output: '1' }
      ],
      testCases: [
        { id: 'p3_m_tc1', input: 's = "abcabcbb"', expected: '3' },
        { id: 'p3_m_tc2', input: 's = "bbbbb"', expected: '1' },
        { id: 'p3_m_tc3', input: 's = "pwwkew"', expected: '3' }
      ],
      timeComplexity: 'O(N) unique scan',
      spaceComplexity: 'O(min(A, N)) letters'
    },
    Hard: {
      title: 'Longest Substring with at most K distinct Chars',
      category: 'Sliding Window',
      constraints: [
        'Handle dynamic K distinct limits.',
        'String size N <= 100,000.',
        'Ensure constant linear hash table scaling.'
      ],
      examples: [
        { input: 's = "eceba", k = 2', output: '3' },
        { input: 's = "aa", k = 1', output: '2' }
      ],
      testCases: [
        { id: 'p3_h_tc1', input: 's = "eceba", k = 2', expected: '3' },
        { id: 'p3_h_tc2', input: 's = "aa", k = 1', expected: '2' },
        { id: 'p3_h_tc3', input: 's = "ccaabbb", k = 2', expected: '5' }
      ],
      timeComplexity: 'O(N) with fast offsets',
      spaceComplexity: 'O(K) lookup map'
    }
  },
  p_4: {
    Easy: {
      title: 'Subarray Sum Equals K (Positive integers)',
      category: 'Prefix Sum',
      constraints: [
        'Array contains only positive integers > 0.',
        'Array size N <= 1,000.',
        'Simple monotonic sliding boundaries accepted.'
      ],
      examples: [
        { input: 'nums = [1, 2, 3], k = 3', output: '2' },
        { input: 'nums = [1, 1, 1], k = 2', output: '2' }
      ],
      testCases: [
        { id: 'p4_tc1', input: 'nums = [1, 2, 3], k = 3', expected: '2' },
        { id: 'p4_tc2', input: 'nums = [1, 1, 1], k = 2', expected: '2' },
        { id: 'p4_tc3', input: 'nums = [2, 3, 5], k = 5', expected: '2' }
      ],
      timeComplexity: 'O(N^2) or O(N)',
      spaceComplexity: 'O(1)'
    },
    Medium: {
      title: 'Subarray Sum Equals K (With Negatives)',
      category: 'Prefix Sum',
      constraints: [
        'Arrays contain positive, zero, and negative elements.',
        'N <= 20,000.',
        'Linear execution bound O(N) with prefix-frequency hash indexes.'
      ],
      examples: [
        { input: 'nums = [1, -1, 0], k = 0', output: '3' },
        { input: 'nums = [3, 4, 7], k = 7', output: '2' }
      ],
      testCases: [
        { id: 'p4_m_tc1', input: 'nums = [1, -1, 0], k = 0', expected: '3' },
        { id: 'p4_m_tc2', input: 'nums = [3, 4, 7], k = 7', expected: '2' },
        { id: 'p4_m_tc3', input: 'nums = [1, 2, 3, -3, 3], k = 3', expected: '4' }
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)'
    },
    Hard: {
      title: 'Continuous Subarray Sum Divisible by K',
      category: 'Prefix Sum',
      constraints: [
        'Determine if subarray size is at least 2 is divisible by dynamic K.',
        'Array size N <= 150,005.',
        'Modulo remainder tracking mapping.'
      ],
      examples: [
        { input: 'nums = [23, 2, 4, 6, 7], k = 6', output: 'true' },
        { input: 'nums = [23, 2, 6, 4, 7], k = 13', output: 'false' }
      ],
      testCases: [
        { id: 'p4_h_tc1', input: 'nums = [23, 2, 4, 6, 7], k = 6', expected: 'true' },
        { id: 'p4_h_tc2', input: 'nums = [23, 2, 6, 4, 7], k = 13', expected: 'false' },
        { id: 'p4_h_tc3', input: 'nums = [23, 2, 4, 6, 6], k = 12', expected: 'true' }
      ],
      timeComplexity: 'O(N) discrete modulo',
      spaceComplexity: 'O(min(N, K))'
    }
  },
  p_5: {
    Easy: {
      title: 'BST Element Traversal Search',
      category: 'Trees',
      constraints: [
        'Binary search tree holds nodes with distinct indices.',
        'Simple recursive tree lookup.',
        'Maximum node count N <= 1000.'
      ],
      examples: [
        { input: 'root = [4, 2, 7, 1, 3], target = 3', output: 'true' },
        { input: 'root = [4, 2, 7, 1, 3], target = 9', output: 'false' }
      ],
      testCases: [
        { id: 'p5_tc1', input: 'root = [4, 2, 7, 1, 3], target = 3', expected: 'true' },
        { id: 'p5_tc2', input: 'root = [4, 2, 7, 1, 3], target = 9', expected: 'false' },
        { id: 'p5_tc3', input: 'root = [10, 5, 20], target = 20', expected: 'true' }
      ],
      timeComplexity: 'O(height)',
      spaceComplexity: 'O(height) stack'
    },
    Medium: {
      title: 'Validate Binary Search Tree (Strict check)',
      category: 'Trees',
      constraints: [
        'Left subtree must be strictly less than node value.',
        'Right subtree must be strictly greater than node value.',
        'Values can span integer bounds. Range: -2^31 to 2^31 - 1.'
      ],
      examples: [
        { input: 'root = [2, 1, 3]', output: 'true' },
        { input: 'root = [5, 1, 4, null, null, 3, 6]', output: 'false' }
      ],
      testCases: [
        { id: 'p5_m_tc1', input: 'root = [2, 1, 3]', expected: 'true' },
        { id: 'p5_m_tc2', input: 'root = [5, 1, 4, null, null, 3, 6]', expected: 'false' },
        { id: 'p5_m_tc3', input: 'root = [10, 5, 15, null, null, 6, 20]', expected: 'false' }
      ],
      timeComplexity: 'O(N) full tree scan',
      spaceComplexity: 'O(N) recursive height'
    },
    Hard: {
      title: 'Reconstruct Swapped Nodes BST',
      category: 'Trees',
      constraints: [
        'Exactly two nodes in the BST are swapped by mistake.',
        'Recover original BST sequence without modifying physical tree hierarchy pointers.',
        'Ensure O(1) auxiliary space (Morris Inorder Traversal).'
      ],
      examples: [
        { input: 'root = [1, 3, null, null, 2]', output: 'root swapped 1 & 3' },
        { input: 'root = [3, 1, 4, null, null, 2]', output: 'root swapped 3 & 2' }
      ],
      testCases: [
        { id: 'p5_h_tc1', input: 'root = [1, 3, null, null, 2]', expected: 'root elements swapped: 1 & 3' },
        { id: 'p5_h_tc2', input: 'root = [3, 1, 4, null, null, 2]', expected: 'root elements swapped: 3 & 2' },
        { id: 'p5_h_tc3', input: 'root = [4, 1, 5, 2, null, null, null, 3]', expected: 'root elements swapped: 4 & 2' }
      ],
      timeComplexity: 'O(N) linear recovery',
      spaceComplexity: 'O(1) auxiliary state'
    }
  },
  p_6: {
    Easy: {
      title: 'Determine Palindrome (Clean chars)',
      category: 'Strings',
      constraints: [
        'Check if entire input sequence is symmetric after stripping non-alphanumeric.',
        'Case-insensitive.',
        'String length N <= 20,000.'
      ],
      examples: [
        { input: 's = "A man, a plan, a canal: Panama"', output: 'true' },
        { input: 's = "race a car"', output: 'false' }
      ],
      testCases: [
        { id: 'p6_tc1', input: 's = "A man, a plan, a canal: Panama"', expected: 'true' },
        { id: 'p6_tc2', input: 's = "race a car"', expected: 'false' },
        { id: 'p6_tc3', input: 's = " "', expected: 'true' }
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)'
    },
    Medium: {
      title: 'Longest Palindromic Substring',
      category: 'Strings',
      constraints: [
        'Track largest contiguous palindrome inside candidate characters.',
        'N <= 1,000.',
        'Standard double pointer center expansions.'
      ],
      examples: [
        { input: 's = "babad"', output: '"bab" or "aba"' },
        { input: 's = "cbbd"', output: '"bb"' }
      ],
      testCases: [
        { id: 'p6_m_tc1', input: 's = "babad"', expected: '"bab"' },
        { id: 'p6_m_tc2', input: 's = "cbbd"', expected: '"bb"' },
        { id: 'p6_m_tc3', input: 's = "a"', expected: '"a"' }
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1) constant'
    },
    Hard: {
      title: 'Count Total Palindromic Substrings (Linear)',
      category: 'Strings',
      constraints: [
        'N <= 150,000.',
        'Must execute in strictly linear time boundaries.',
        'O(N^2) algorithms will trigger Time Limit Exceeded (TLE).'
      ],
      examples: [
        { input: 's = "abacaba"', output: '12' },
        { input: 's = "aaaa"', output: '10' }
      ],
      testCases: [
        { id: 'p6_h_tc1', input: 's = "abacaba"', expected: '12' },
        { id: 'p6_h_tc2', input: 's = "aaaa"', expected: '10' },
        { id: 'p6_h_tc3', input: 's = "abc"', expected: '3' }
      ],
      timeComplexity: 'O(N) Manacher\'s algorithm',
      spaceComplexity: 'O(N) table parameters'
    }
  }
};
