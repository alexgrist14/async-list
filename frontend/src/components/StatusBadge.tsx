import type { JobStatus, UrlStatus } from '../types/job';
import { jobStatusLabel, urlStatusLabel } from '../utils/format';
import styles from './StatusBadge.module.scss';

interface Props {
  status: JobStatus | UrlStatus;
  kind?: 'job' | 'url';
}

export const StatusBadge = ({ status, kind = 'job' }: Props) => {
  const label =
    kind === 'job' ? jobStatusLabel(status as JobStatus) : urlStatusLabel(status as UrlStatus);

  return <span className={`${styles.badge} ${styles[status]}`}>{label}</span>;
};
