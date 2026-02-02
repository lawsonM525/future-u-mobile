// User types
export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  credits?: number;
  createdAt?: string;
}

// Timeline types
export interface TimelineCheckpoint {
  id: string;
  title: string;
  description: string;
  year: number;
  quarter?: number;
  status: 'completed' | 'in-progress' | 'upcoming';
  milestones?: string[];
  skills?: string[];
}

// Goal types
export interface Goal {
  id: string;
  userId: string;
  title: string;
  description?: string;
  category: 'career' | 'education' | 'personal' | 'financial' | 'health';
  status: 'not-started' | 'in-progress' | 'completed';
  targetDate?: string;
  createdAt: string;
  updatedAt: string;
}

// Quest types
export interface Quest {
  id: string;
  userId: string;
  goalId?: string;
  title: string;
  description?: string;
  status: 'pending' | 'completed';
  dueDate?: string;
  xpReward?: number;
  resources?: QuestResource[];
  createdAt: string;
  completedAt?: string;
}

export interface QuestResource {
  id: string;
  title: string;
  url: string;
  type: 'article' | 'video' | 'course' | 'book' | 'tool';
}

// Report types
export interface Report {
  id: string;
  userId: string;
  type: 'quickie' | 'medium' | 'deep-dive';
  content: ReportContent;
  archetypeTag?: string;
  createdAt: string;
}

export interface ReportContent {
  summary: string;
  strengths: string[];
  challenges: string[];
  opportunities: string[];
  nextSteps: string[];
  careerPaths: CareerPath[];
}

export interface CareerPath {
  title: string;
  description: string;
  matchScore: number;
  skills: string[];
  timeline: string;
}

// Quiz types
export interface QuizProgress {
  userId: string;
  quizType: string;
  currentQuestionIndex: number;
  answers: Record<number, string>;
  completedSections: number[];
  status: 'in_progress' | 'completed' | 'abandoned';
  startedAt: string;
  lastUpdatedAt: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Navigation types
export type DashboardTab = 'strategy' | 'goals' | 'quests' | 'resources' | 'account' | 'coach' | 'friends';
