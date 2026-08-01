import api from '@/lib/api';
import { DashboardSummary } from '@/types/api';

export const dashboardService = {
  getSummary: async (): Promise<DashboardSummary> => {
    const response = await api.get<DashboardSummary>('/api/dashboard/summary');
    return response.data;
  },
};
