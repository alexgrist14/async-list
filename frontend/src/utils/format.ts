import type { JobStatus, UrlStatus } from '../types/job';

const JOB_STATUS_LABELS: Record<JobStatus, string> = {
  pending: 'В очереди',
  in_progress: 'Выполняется',
  completed: 'Завершено',
  cancelled: 'Отменено',
  failed: 'Ошибка',
};

const URL_STATUS_LABELS: Record<UrlStatus, string> = {
  pending: 'В очереди',
  in_progress: 'Проверяется',
  success: 'Успешно',
  error: 'Ошибка',
  cancelled: 'Отменено',
};

export const jobStatusLabel = (status: JobStatus): string => JOB_STATUS_LABELS[status] ?? status;

export const urlStatusLabel = (status: UrlStatus): string => URL_STATUS_LABELS[status] ?? status;

export const formatDateTime = (value: string | null): string => {
  if (!value) {
    return '—';
  }

  return new Date(value).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

export const formatDuration = (ms: number | null): string => {
  if (ms === null) {
    return '—';
  }

  return ms < 1000 ? `${ms} мс` : `${(ms / 1000).toFixed(1)} с`;
};
