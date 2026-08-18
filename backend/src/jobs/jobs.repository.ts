import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { Job, UrlCheck } from './job.types';

@Injectable()
export class JobsRepository {
  private readonly jobs = new Map<string, Job>();

  create(urls: string[]): Job {
    const checks: UrlCheck[] = urls.map((url) => ({
      id: randomUUID(),
      url,
      status: 'pending',
      httpStatus: null,
      error: null,
      startedAt: null,
      finishedAt: null,
    }));

    const job: Job = {
      id: randomUUID(),
      status: 'pending',
      createdAt: new Date(),
      startedAt: null,
      finishedAt: null,
      checks,
    };

    this.jobs.set(job.id, job);
    return job;
  }

  findById(id: string): Job | undefined {
    return this.jobs.get(id);
  }

  findAll(limit?: number): Job[] {
    const sorted = [...this.jobs.values()].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
    return limit ? sorted.slice(0, limit) : sorted;
  }
}
