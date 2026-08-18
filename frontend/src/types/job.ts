export type JobStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'failed';

export type UrlStatus = 'pending' | 'in_progress' | 'success' | 'error' | 'cancelled';

export interface JobStats {
  total: number;
  pending: number;
  inProgress: number;
  success: number;
  error: number;
  cancelled: number;
  processed: number;
}

export interface JobSummary {
  id: string;
  status: JobStatus;
  createdAt: string;
  startedAt: string | null;
  finishedAt: string | null;
  stats: JobStats;
}

export interface UrlCheck {
  id: string;
  url: string;
  status: UrlStatus;
  httpStatus: number | null;
  error: string | null;
  startedAt: string | null;
  finishedAt: string | null;
  durationMs: number | null;
}

export interface JobDetails extends JobSummary {
  urls: UrlCheck[];
}

const FINAL_STATUSES: JobStatus[] = ['completed', 'cancelled', 'failed'];

export const isFinalStatus = (status: JobStatus): boolean => FINAL_STATUSES.includes(status);
