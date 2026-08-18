import { useJobsStore } from '../store/jobsStore';
import type { JobSummary } from '../types/job';
import { formatDateTime } from '../utils/format';
import { StatusBadge } from './StatusBadge';
import styles from './JobList.module.scss';

const describeStats = (job: JobSummary): string => {
  const { total, success, error } = job.stats;
  return `${total} URL · ${success} ок · ${error} ошибок`;
};

export const JobList = () => {
  const jobs = useJobsStore((state) => state.jobs);
  const jobsError = useJobsStore((state) => state.jobsError);
  const jobsLoading = useJobsStore((state) => state.jobsLoading);
  const activeJobId = useJobsStore((state) => state.activeJobId);
  const selectJob = useJobsStore((state) => state.selectJob);

  if (jobsError) {
    return <p className={styles.message}>{jobsError}</p>;
  }

  if (jobs.length === 0) {
    return <p className={styles.message}>{jobsLoading ? 'Загружаем…' : 'Заданий пока нет'}</p>;
  }

  return (
    <ul className={styles.list}>
      {jobs.map((job) => (
        <li key={job.id}>
          <button
            type="button"
            className={`${styles.item} ${job.id === activeJobId ? styles.active : ''}`}
            onClick={() => selectJob(job.id)}
          >
            <div className={styles.head}>
              <span className={styles.id}>{job.id.slice(0, 8)}</span>
              <StatusBadge status={job.status} />
            </div>
            <div className={styles.meta}>
              <span>{formatDateTime(job.createdAt)}</span>
              <span>{describeStats(job)}</span>
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
};
