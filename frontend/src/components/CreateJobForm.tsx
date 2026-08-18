import { useState } from 'react';
import type { FormEvent } from 'react';
import { useJobsStore } from '../store/jobsStore';
import styles from './CreateJobForm.module.scss';

const PLACEHOLDER = 'https://example.com\nhttps://github.com';

export const CreateJobForm = () => {
  const [text, setText] = useState('');
  const creating = useJobsStore((state) => state.creating);
  const createError = useJobsStore((state) => state.createError);
  const createJob = useJobsStore((state) => state.createJob);

  const urls = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (urls.length === 0) {
      return;
    }

    const created = await createJob(urls);
    if (created) {
      setText('');
    }
  };

  return (
    <form className={styles.form} onSubmit={(event) => void handleSubmit(event)}>
      <label className={styles.label} htmlFor="urls">
        Список URL, по одному в строке
      </label>
      <textarea
        id="urls"
        className={styles.textarea}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder={PLACEHOLDER}
        rows={8}
        spellCheck={false}
      />

      <div className={styles.actions}>
        <button className={styles.button} type="submit" disabled={creating || urls.length === 0}>
          {creating ? 'Отправляем…' : 'Запустить проверку'}
        </button>
        <span className={styles.counter}>{urls.length} URL</span>
      </div>

      {createError && <p className={styles.error}>{createError}</p>}
    </form>
  );
};
