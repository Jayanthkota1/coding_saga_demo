import { 
  Problem, 
  RoadmapNode, 
  InterviewCard, 
  StudentRank, 
  Achievement, 
  Activity, 
  Contest, 
  ChatMessage 
} from './types';

export const USER_PROFILE = {
  name: 'Jayanth',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
  level: 12,
  xpCurrent: 870,
  xpRequired: 1000,
  xpTotal: 12870,
  coins: 460,
  streak: 18,
  readinessRate: 87,
  solvedCount: 126,
  dailyGoalProgress: 1, // out of 2
  dailyGoalMax: 2,
};

export const CONTINUE_LEARNING_DATA = {
  topic: 'Binary Search',
  subTopic: 'Search in Rotated Sorted Array',
  progress: 65,
  estMin: 20,
  totalSubTopics: 8,
  completedSubTopics: 5,
};

export const MOCK_ROADMAP: RoadmapNode[] = [
  {
    id: 'rd_arrays',
    title: 'Arrays',
    phase: 'Foundation',
    status: 'Completed',
    topics: ['Declaration', 'Traversal', '2D Matrices', 'Reverse']
  },
  {
    id: 'rd_strings',
    title: 'Strings',
    phase: 'Foundation',
    status: 'Completed',
    topics: ['Manipulations', 'Anagrams', 'Palindromes']
  },
  {
    id: 'rd_searching',
    title: 'Searching',
    phase: 'Foundation',
    status: 'Completed',
    topics: ['Linear Search', 'Binary Search', 'Ternary Search']
  },
  {
    id: 'rd_sliding_window',
    title: 'Sliding Window',
    phase: 'Intermediate',
    status: 'Current',
    topics: ['Fixed Window', 'Variable Window', 'Two Pointers']
  },
  {
    id: 'rd_prefix_sum',
    title: 'Prefix Sum',
    phase: 'Intermediate',
    status: 'Upcoming',
    topics: ['1D Accumulation', 'Difference Array', '2D Prefix Sum']
  },
  {
    id: 'rd_trees',
    title: 'Trees',
    phase: 'Advanced',
    status: 'Upcoming',
    topics: ['Binary Trees', 'BST Operations', 'Inorder Successor']
  },
  {
    id: 'rd_graphs',
    title: 'Graphs',
    phase: 'Advanced',
    status: 'Upcoming',
    topics: ['BFS & DFS', 'Dijkstra', 'MST Algorithms']
  },
  {
    id: 'rd_dp',
    title: 'Dynamic Programming',
    phase: 'Advanced',
    status: 'Upcoming',
    topics: ['Memoization', 'Tabulation', 'Knapsack Pattern']
  }
];

export const MOCK_PROBLEMS: Problem[] = [
  {
    id: 'p_1',
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Arrays',
    acceptanceRate: '49.8%',
    xpReward: 100,
    solved: true
  },
  {
    id: 'p_2',
    title: 'Search in Rotated Sorted Array',
    difficulty: 'Medium',
    category: 'Binary Search',
    acceptanceRate: '38.9%',
    xpReward: 150,
    solved: false
  },
  {
    id: 'p_3',
    title: 'Longest Substring Without Repeating Chars',
    difficulty: 'Medium',
    category: 'Sliding Window',
    acceptanceRate: '33.8%',
    xpReward: 150,
    solved: false
  },
  {
    id: 'p_4',
    title: 'Subarray Sum Equals K',
    difficulty: 'Medium',
    category: 'Prefix Sum',
    acceptanceRate: '43.5%',
    xpReward: 180,
    solved: false
  },
  {
    id: 'p_5',
    title: 'Validate Binary Search Tree',
    difficulty: 'Hard',
    category: 'Trees',
    acceptanceRate: '31.2%',
    xpReward: 250,
    solved: false
  },
  {
    id: 'p_6',
    title: 'Longest Palindromic Substring',
    difficulty: 'Medium',
    category: 'Strings',
    acceptanceRate: '32.1%',
    xpReward: 150,
    solved: true
  }
];

export const MOCK_INTERVIEW_PREP: InterviewCard[] = [
  {
    id: 'int_hr',
    title: 'HR Interview Coach',
    description: 'Master placement behavioral indicators, standard strengths & weaknesses, and 5-year goals questions.',
    progress: 80,
    icon: 'UserCheck',
    questionsCount: 20,
    tags: ['Behavioral', 'Culture Fit', 'STAR Method']
  },
  {
    id: 'int_tech',
    title: 'Technical Interview Core',
    description: 'Learn runtime analysis (Big O), standard data structure trade-offs, and critical sorting mechanisms.',
    progress: 45,
    icon: 'Cpu',
    questionsCount: 35,
    tags: ['Complexity', 'Data Structures', 'Vetting']
  },
  {
    id: 'int_java',
    title: 'Java Interview Blueprint',
    description: 'Deep dive into standard multi-threading, OOP concepts, JVM architecture, garbage collection, and HashMap internals.',
    progress: 90,
    icon: 'Coffee',
    questionsCount: 25,
    tags: ['OOP', 'Concurrency', 'JVM Core']
  },
  {
    id: 'int_sql',
    title: 'SQL & Database Design',
    description: 'Write nested joins, subqueries, complex aggregations, indexes, normalizing tables, and ACID transaction rules.',
    progress: 60,
    icon: 'Database',
    questionsCount: 18,
    tags: ['Queries', 'Indexing', 'Normal Forms']
  },
  {
    id: 'int_sys',
    title: 'System Design Basics',
    description: 'Understand CDN caching, load balancers, rate limiters, horizontal scaling, and vertical sharding setups.',
    progress: 20,
    icon: 'Network',
    questionsCount: 15,
    tags: ['High Availability', 'Scaling', 'System Base']
  },
  {
    id: 'int_beh',
    title: 'Behavioral Situational',
    description: 'Structure conflict mitigation, project leadership scenarios, and team failures using standard structures.',
    progress: 75,
    icon: 'MessageSquareText',
    questionsCount: 30,
    tags: ['STAR Scenario', 'Leadership', 'Team Dynamics']
  }
];

export const MOCK_LEADERBOARD: StudentRank[] = [
  {
    rank: 1,
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=150',
    name: 'Siddharth Roy',
    xp: 14890,
    school: 'IIT Madras'
  },
  {
    rank: 2,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    name: 'Aditi Sharma',
    xp: 13950,
    school: 'BITS Pilani'
  },
  {
    rank: 3,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    name: 'Jayanth',
    xp: 12870,
    isCurrentUser: true,
    school: 'PES University'
  },
  {
    rank: 4,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150',
    name: 'Kanishk Jain',
    xp: 12510,
    school: 'DTU Delhi'
  },
  {
    rank: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    name: 'Pooja Hegde',
    xp: 12100,
    school: 'RVCE Bangalore'
  }
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach_first',
    name: 'First Problem',
    description: 'Submitted and successfully verified your very first correct problem solution.',
    badge: 'Trophy',
    unlockedAt: '2026-05-10',
    xpValue: 100,
    color: 'from-amber-400 to-orange-500'
  },
  {
    id: 'ach_streak',
    name: '7 Day Streak',
    description: 'Consecutively coded on CodePath seven days in a row without breaking focus.',
    badge: 'Flame',
    unlockedAt: '2026-06-12',
    xpValue: 200,
    color: 'from-orange-500 to-red-600'
  },
  {
    id: 'ach_xp_centurion',
    name: '100 XP Century',
    description: 'Earned single XP allocations in single sessions exceeding milestones multiple times.',
    badge: 'Zap',
    unlockedAt: '2026-06-18',
    xpValue: 150,
    color: 'from-cyan-400 to-blue-500'
  },
  {
    id: 'ach_arrays',
    name: 'Array Master',
    description: 'Successfully completed the entire Foundation-level roadmap section for Array manipulations.',
    badge: 'Layers',
    unlockedAt: '2026-06-20',
    xpValue: 300,
    color: 'from-emerald-400 to-teal-500'
  },
  {
    id: 'ach_binary_search',
    name: 'Binary Search Expert',
    description: 'Completed complex divide-and-conquer logarithmic complexity challenges.',
    badge: 'Binary',
    xpValue: 500,
    color: 'from-indigo-500 to-purple-600' // Locked by default
  }
];

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: 'act_1',
    type: 'solved',
    title: 'Completed: Two Sum',
    detail: 'Solved using standard hashing technique in O(N) runtime.',
    timestamp: '2 hours ago'
  },
  {
    id: 'act_2',
    type: 'unlocked',
    title: 'Unlocked: Sliding Window',
    detail: 'Master state patterns with Fixed and Variable widths.',
    timestamp: 'Yesterday at 4:15 PM'
  },
  {
    id: 'act_3',
    type: 'xp',
    title: 'Reached: 100 XP',
    detail: 'Unlocked supplementary reward bundle for top-tier participation.',
    timestamp: '3 days ago'
  },
  {
    id: 'act_4',
    type: 'contest',
    title: 'Joined: Weekly Contest',
    detail: 'Registered for Weekly Coding Battle scheduled for Saturday evening.',
    timestamp: '4 days ago'
  }
];

export const MOCK_CONTESTS: Contest[] = [
  {
    id: 'c_weekly',
    title: 'Weekly Coding Battle',
    date: 'Saturday',
    time: '8:00 PM - 10:00 PM',
    xpReward: 300,
    registrants: 5420,
    duration: '2 Hours'
  },
  {
    id: 'c_monthly',
    title: 'Monthly Placement Challenge',
    date: 'Next Week',
    time: 'Sunday, 6:00 PM',
    xpReward: 1000,
    registrants: 18450,
    duration: '3 Hours'
  }
];

export const STATIC_MOTIVATIONAL_QUOTES = [
  "“The secret of getting ahead is getting started.” — Mark Twain",
  "“The only way to learn a new programming language is by writing programs in it.” — Dennis Ritchie",
  "“Consistency beats intensity. 15 minutes of coding every day yields compounding gains.” — Tech Pro Tip",
  "“An algorithm must be seen to be believed.” — Donald Knuth",
  "“First, solve the problem. Then, write the code.” — John Johnson"
];

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'ch_1',
    sender: 'student',
    text: "I don't understand Binary Search.",
    timestamp: '10:30 AM'
  },
  {
    id: 'ch_2',
    sender: 'ai',
    text: "Binary Search is a 'Divide and Conquer' algorithm. Instead of checking items 1-by-1, you check the middle element. If it's too large, throw away the right side; if too small, throw away the left side. Let's solve it step by step!",
    timestamp: '10:31 AM'
  }
];
