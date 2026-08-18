import { CreateJobForm } from './components/CreateJobForm';
import { JobDetails } from './components/JobDetails';
import { JobList } from './components/JobList';
import { useActiveJobPolling, useJobsListPolling } from './hooks/usePolling';
import styles from './App.module.scss';

const App = () => {
  useJobsListPolling();
  useActiveJobPolling();

  return (
    <div className={styles.app}>
      <header className={styles.topbar}>
        <h1>Проверка списка URL</h1>
      </header>

      <main className={styles.layout}>
        <aside className={styles.sidebar}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Новое задание</h2>
            <CreateJobForm />
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Последние задания</h2>
            <JobList />
          </section>
        </aside>

        <section className={styles.card}>
          <JobDetails />
        </section>
      </main>
    </div>
  );
};

export default App;
