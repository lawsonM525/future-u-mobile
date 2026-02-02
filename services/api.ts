import * as SecureStore from 'expo-secure-store';
import { ApiResponse, Goal, Quest, Report, TimelineCheckpoint, QuizProgress } from '@/types';

// Base URL for the FutureU API
// In production, this should point to your deployed backend
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://future-u.vercel.app';

const TOKEN_KEY = 'future-u-auth-token';

class ApiService {
  private async getHeaders(): Promise<HeadersInit> {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const headers = await this.getHeaders();
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          ...headers,
          ...options.headers,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error || 'Request failed' };
      }

      return { success: true, data };
    } catch (error) {
      console.error('API request failed:', error);
      return { success: false, error: 'Network error' };
    }
  }

  // Timeline
  async getTimeline(): Promise<ApiResponse<{ checkpoints: TimelineCheckpoint[] }>> {
    return this.request('/api/get-timeline');
  }

  async generateTimeline(reportId: string): Promise<ApiResponse<{ checkpoints: TimelineCheckpoint[] }>> {
    return this.request('/api/generate-timeline', {
      method: 'POST',
      body: JSON.stringify({ reportId }),
    });
  }

  // Goals
  async getGoals(): Promise<ApiResponse<Goal[]>> {
    return this.request('/api/goals');
  }

  async createGoal(goal: Partial<Goal>): Promise<ApiResponse<Goal>> {
    return this.request('/api/goals', {
      method: 'POST',
      body: JSON.stringify(goal),
    });
  }

  async updateGoal(id: string, updates: Partial<Goal>): Promise<ApiResponse<Goal>> {
    return this.request(`/api/goals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteGoal(id: string): Promise<ApiResponse<void>> {
    return this.request(`/api/goals/${id}`, {
      method: 'DELETE',
    });
  }

  async getGoalCount(): Promise<ApiResponse<{ count: number }>> {
    return this.request('/api/goals/count');
  }

  // Quests
  async getQuests(): Promise<ApiResponse<Quest[]>> {
    return this.request('/api/quests');
  }

  async getQuest(id: string): Promise<ApiResponse<Quest>> {
    return this.request(`/api/quests/${id}`);
  }

  async updateQuest(id: string, updates: Partial<Quest>): Promise<ApiResponse<Quest>> {
    return this.request(`/api/quests/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async getQuestResources(id: string): Promise<ApiResponse<Quest['resources']>> {
    return this.request(`/api/quests/${id}/resources`);
  }

  // Report
  async getReport(): Promise<ApiResponse<Report & { reportId: string; archetypeTag?: string }>> {
    return this.request('/api/get-report');
  }

  // Quiz Progress
  async getQuizProgress(): Promise<ApiResponse<QuizProgress>> {
    return this.request('/api/quiz-progress');
  }

  async saveQuizProgress(progress: Partial<QuizProgress>): Promise<ApiResponse<QuizProgress>> {
    return this.request('/api/quiz-progress', {
      method: 'POST',
      body: JSON.stringify(progress),
    });
  }

  // Strategy Resources
  async getStrategyResources(): Promise<ApiResponse<any>> {
    return this.request('/api/strategy-resources');
  }
}

export const api = new ApiService();
