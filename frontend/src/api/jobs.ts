import type { JobDetails, JobSummary } from '../types/job';
import { request } from './http';

export const jobsApi = {
  create: (urls: string[]): Promise<{ jobId: string }> =>
    request('/jobs', {
      method: 'POST',
      body: JSON.stringify({ urls }),
    }),

  list: (limit = 20): Promise<JobSummary[]> => request(`/jobs?limit=${limit}`),

  details: (id: string): Promise<JobDetails> => request(`/jobs/${id}`),

  cancel: (id: string): Promise<JobDetails> => request(`/jobs/${id}`, { method: 'DELETE' }),
};
