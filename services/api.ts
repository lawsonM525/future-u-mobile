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

      const contentType = response.headers.get('content-type') || '';
      const hasJson = contentType.includes('application/json');
      const isNoContent = response.status === 204;
      let data: any = null;

      if (!isNoContent) {
        if (hasJson) {
          try {
            data = await response.json();
          } catch {
            data = null;
          }
        } else {
          try {
            data = await response.text();
          } catch {
            data = null;
          }
        }
      }

      if (!response.ok) {
        const errorMessage =
          (data && typeof data === 'object' && 'error' in data && data.error) ||
          (typeof data === 'string' && data.trim().length > 0 && data) ||
          `Request failed (${response.status})`;
        return { success: false, error: errorMessage };
      }

      return { success: true, data: data ?? undefined };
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
