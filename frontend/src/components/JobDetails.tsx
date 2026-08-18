import { useJobsStore } from '../store/jobsStore';
import { isFinalStatus } from '../types/job';
import { formatDateTime, formatDuration } from '../utils/format';
import { ProgressBar } from './ProgressBar';
import { StatusBadge } from './StatusBadge';
import { UrlTable } from './UrlTable';
import styles from './JobDetails.module.scss';

export const JobDetails = () => {
  const activeJobId = useJobsStore((state) => state.activeJobId);
  const job = useJobsStore((state) => state.activeJob);
  const detailsError = useJobsStore((state) => state.detailsError);
  const detailsLoading = useJobsStore((state) => state.detailsLoading);
  const cancelling = useJobsStore((state) => state.cancelling);
  const cancelActiveJob = useJobsStore((state) => state.cancelActiveJob);

  if (!activeJobId) {
    return <p className={styles.placeholder}>Создайте задание или выберите его из списка слева</p>;
  }

  if (detailsError && !job) {
    return <p className={styles.error}>{detailsError}</p>;
  }

  if (!job) {
    return <p className={styles.placeholder}>{detailsLoading ? 'Загружаем…' : ''}</p>;
  }

  const finished = isFinalStatus(job.status);
  const totalDuration =
    job.startedAt && job.finishedAt
      ? new Date(job.finishedAt).getTime() - new Date(job.startedAt).getTime()
      : null;

  return (
    <section className={styles.details}>
      <header className={styles.header}>
        <div>
          <div className={styles.title}>
            <h2>Задание</h2>
            <StatusBadge status={job.status} />
          </div>
          <p className={styles.id}>{job.id}</p>
        </div>

        {!finished && (
          <button
            type="button"
            className={styles.cancel}
            onClick={() => void cancelActiveJob()}
            disabled={cancelling}
          >
            {cancelling ? 'Отменяем…' : 'Отменить задание'}
          </button>
        )}
      </header>

      <ProgressBar processed={job.stats.processed} total={job.stats.total} />

      <dl className={styles.summary}>
        <div>
          <dt>Создано</dt>
          <dd>{formatDateTime(job.createdAt)}</dd>
        </div>
        <div>
          <dt>Успешно</dt>
          <dd>{job.stats.success}</dd>
        </div>
        <div>
          <dt>С ошибкой</dt>
          <dd>{job.stats.error}</dd>
        </div>
        <div>
          <dt>Отменено</dt>
          <dd>{job.stats.cancelled}</dd>
        </div>
        <div>
          <dt>Общее время</dt>
          <dd>{formatDuration(totalDuration)}</dd>
        </div>
      </dl>

      {detailsError && <p className={styles.error}>{detailsError}</p>}

      <UrlTable urls={job.urls} />
    </section>
  );
};
