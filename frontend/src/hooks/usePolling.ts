import { useEffect } from 'react';
import { useJobsStore } from '../store/jobsStore';
import { isFinalStatus } from '../types/job';

const ACTIVE_JOB_INTERVAL = 1000;
const JOBS_LIST_INTERVAL = 5000;

export const useActiveJobPolling = (): void => {
  const activeJobId = useJobsStore((state) => state.activeJobId);

  useEffect(() => {
    if (!activeJobId) {
      return;
    }

    let stopped = false;
    let timer: number | undefined;

    const tick = async () => {
      await useJobsStore.getState().loadActiveJob(activeJobId);
      if (stopped) {
        return;
      }

      const { activeJob } = useJobsStore.getState();
      if (activeJob && isFinalStatus(activeJob.status)) {
        void useJobsStore.getState().loadJobs();
        return;
      }

      timer = window.setTimeout(() => void tick(), ACTIVE_JOB_INTERVAL);
    };

    void tick();

    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, [activeJobId]);
};

export const useJobsListPolling = (): void => {
  useEffect(() => {
    const loadJobs = () => void useJobsStore.getState().loadJobs();

    loadJobs();
    const timer = window.setInterval(loadJobs, JOBS_LIST_INTERVAL);

    return () => window.clearInterval(timer);
  }, []);
};
