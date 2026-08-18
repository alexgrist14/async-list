export const JOB_STATUSES = ['pending', 'in_progress', 'completed', 'cancelled', 'failed'] as const;
export type JobStatus = (typeof JOB_STATUSES)[number];

export const URL_STATUSES = ['pending', 'in_progress', 'success', 'error', 'cancelled'] as const;
export type UrlStatus = (typeof URL_STATUSES)[number];

export const TERMINAL_JOB_STATUSES: JobStatus[] = ['completed', 'cancelled', 'failed'];

export interface UrlCheck {
  id: string;
  url: string;
  status: UrlStatus;
  httpStatus: number | null;
  error: string | null;
  startedAt: Date | null;
  finishedAt: Date | null;
}

export interface Job {
  id: string;
  status: JobStatus;
  createdAt: Date;
  startedAt: Date | null;
  finishedAt: Date | null;
  checks: UrlCheck[];
}

export interface JobStats {
  total: number;
  pending: number;
  inProgress: number;
  success: number;
  error: number;
  cancelled: number;
  processed: number;
}

export const collectStats = (job: Job): JobStats => {
  const stats: JobStats = {
    total: job.checks.length,
    pending: 0,
    inProgress: 0,
    success: 0,
    error: 0,
    cancelled: 0,
    processed: 0,
  };

  for (const check of job.checks) {
    switch (check.status) {
      case 'pending':
        stats.pending += 1;
        break;
      case 'in_progress':
        stats.inProgress += 1;
        break;
      case 'success':
        stats.success += 1;
        break;
      case 'error':
        stats.error += 1;
        break;
      case 'cancelled':
        stats.cancelled += 1;
        break;
    }
  }

  stats.processed = stats.success + stats.error + stats.cancelled;
  return stats;
};
