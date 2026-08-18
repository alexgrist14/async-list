import styles from './ProgressBar.module.scss';

interface Props {
  processed: number;
  total: number;
}

export const ProgressBar = ({ processed, total }: Props) => {
  const percent = total === 0 ? 0 : Math.round((processed / total) * 100);

  return (
    <div className={styles.wrapper}>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
      <span className={styles.caption}>
        {processed} из {total} обработано
      </span>
    </div>
  );
};
