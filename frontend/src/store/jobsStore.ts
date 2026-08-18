import { create } from 'zustand';
import { jobsApi } from '../api/jobs';
import type { JobDetails, JobSummary } from '../types/job';

interface JobsState {
  jobs: JobSummary[];
  jobsError: string | null;
  jobsLoading: boolean;

  activeJobId: string | null;
  activeJob: JobDetails | null;
  detailsError: string | null;
  detailsLoading: boolean;

  createError: string | null;
  creating: boolean;
  cancelling: boolean;

  loadJobs: () => Promise<void>;
  createJob: (urls: string[]) => Promise<boolean>;
  selectJob: (id: string) => void;
  loadActiveJob: (id: string) => Promise<void>;
  cancelActiveJob: () => Promise<void>;
}

const errorMessage = (error: unknown): string =>
  error instanceof Error ? error.message : 'Неизвестная ошибка';

export const useJobsStore = create<JobsState>((set, get) => ({
  jobs: [],
  jobsError: null,
  jobsLoading: false,

  activeJobId: null,
  activeJob: null,
  detailsError: null,
  detailsLoading: false,

  createError: null,
  creating: false,
  cancelling: false,

  loadJobs: async () => {
    set({ jobsLoading: true });
    try {
      const jobs = await jobsApi.list();
      set({ jobs, jobsError: null });
    } catch (error) {
      set({ jobsError: errorMessage(error) });
    } finally {
      set({ jobsLoading: false });
    }
  },

  createJob: async (urls) => {
    set({ creating: true, createError: null });
    try {
      const { jobId } = await jobsApi.create(urls);
      get().selectJob(jobId);
      void get().loadJobs();
      return true;
    } catch (error) {
      set({ createError: errorMessage(error) });
      return false;
    } finally {
      set({ creating: false });
    }
  },

  selectJob: (id) => {
    if (get().activeJobId === id) {
      return;
    }
    set({ activeJobId: id, activeJob: null, detailsError: null, detailsLoading: true });
  },

  loadActiveJob: async (id) => {
    try {
      const details = await jobsApi.details(id);
      if (get().activeJobId !== id) {
        return;
      }
      set({ activeJob: details, detailsError: null });
    } catch (error) {
      if (get().activeJobId !== id) {
        return;
      }
      set({ detailsError: errorMessage(error) });
    } finally {
      if (get().activeJobId === id) {
        set({ detailsLoading: false });
      }
    }
  },

  cancelActiveJob: async () => {
    const id = get().activeJobId;
    if (!id) {
      return;
    }

    set({ cancelling: true });
    try {
      const details = await jobsApi.cancel(id);
      if (get().activeJobId === id) {
        set({ activeJob: details });
      }
      void get().loadJobs();
    } catch (error) {
      if (get().activeJobId === id) {
        set({ detailsError: errorMessage(error) });
      }
    } finally {
      set({ cancelling: false });
    }
  },
}));
