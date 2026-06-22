export interface Problem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  acceptanceRate: string;
  xpReward: number;
  solved: boolean;
}

export interface RoadmapNode {
  id: string;
  title: string;
  phase: 'Foundation' | 'Intermediate' | 'Advanced';
  status: 'Completed' | 'Current' | 'Upcoming';
  topics: string[];
}

export interface InterviewCard {
  id: string;
  title: string;
  description: string;
  progress: number;
  icon: string;
  questionsCount: number;
  tags: string[];
}

export interface StudentRank {
  rank: number;
  avatar: string;
  name: string;
  xp: number;
  isCurrentUser?: boolean;
  school: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  badge: string; // lucide icon name or emoji representation
  unlockedAt?: string;
  xpValue: number;
  color: string;
}

export interface Activity {
  id: string;
  type: 'solved' | 'unlocked' | 'xp' | 'contest';
  title: string;
  detail: string;
  timestamp: string;
}

export interface Contest {
  id: string;
  title: string;
  date: string;
  time: string;
  xpReward: number;
  registrants: number;
  duration: string;
}

export interface ChatMessage {
  id: string;
  sender: 'student' | 'ai';
  text: string;
  timestamp: string;
}
