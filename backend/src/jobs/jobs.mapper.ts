import { collectStats } from './job.types';
import type { Job, JobStats, UrlCheck } from './job.types';

export interface JobSummaryView {
  id: string;
  status: string;
  createdAt: string;
  startedAt: string | null;
  finishedAt: string | null;
  stats: JobStats;
}

export interface UrlCheckView {
  id: string;
  url: string;
  status: string;
  httpStatus: number | null;
  error: string | null;
  startedAt: string | null;
  finishedAt: string | null;
  durationMs: number | null;
}

export interface JobDetailsView extends JobSummaryView {
  urls: UrlCheckView[];
}

const iso = (date: Date | null): string | null => date?.toISOString() ?? null;

const toUrlCheck = (check: UrlCheck): UrlCheckView => {
  const durationMs =
    check.startedAt && check.finishedAt
      ? check.finishedAt.getTime() - check.startedAt.getTime()
      : null;

  return {
    id: check.id,
    url: check.url,
    status: check.status,
    httpStatus: check.httpStatus,
    error: check.error,
    startedAt: iso(check.startedAt),
    finishedAt: iso(check.finishedAt),
    durationMs,
  };
};

export const toSummary = (job: Job): JobSummaryView => ({
  id: job.id,
  status: job.status,
  createdAt: job.createdAt.toISOString(),
  startedAt: iso(job.startedAt),
  finishedAt: iso(job.finishedAt),
  stats: collectStats(job),
});

export const toDetails = (job: Job): JobDetailsView => ({
  ...toSummary(job),
  urls: job.checks.map(toUrlCheck),
});
