import type { UrlCheck } from '../types/job';
import { formatDuration } from '../utils/format';
import { StatusBadge } from './StatusBadge';
import styles from './UrlTable.module.scss';

interface Props {
  urls: UrlCheck[];
}

export const UrlTable = ({ urls }: Props) => (
  <div className={styles.wrapper}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th>URL</th>
          <th>Статус</th>
          <th>HTTP</th>
          <th>Длительность</th>
          <th>Сообщение</th>
        </tr>
      </thead>
      <tbody>
        {urls.map((check) => (
          <tr key={check.id}>
            <td className={styles.url} title={check.url}>
              {check.url}
            </td>
            <td>
              <StatusBadge status={check.status} kind="url" />
            </td>
            <td className={styles.code}>{check.httpStatus ?? '—'}</td>
            <td className={styles.code}>{formatDuration(check.durationMs)}</td>
            <td className={check.error ? styles.error : undefined}>{check.error ?? '—'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
