import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Job, TERMINAL_JOB_STATUSES } from './job.types';
import { JobProcessorService } from './job-processor.service';
import { JobsRepository } from './jobs.repository';

@Injectable()
export class JobsService {
  constructor(
    private readonly repository: JobsRepository,
    private readonly processor: JobProcessorService,
  ) {}

  create(urls: string[]): Job {
    const job = this.repository.create(urls);
    this.processor.start(job);
    return job;
  }

  findAll(limit?: number): Job[] {
    return this.repository.findAll(limit);
  }

  findOne(id: string): Job {
    const job = this.repository.findById(id);
    if (!job) {
      throw new NotFoundException(`Job ${id} not found`);
    }
    return job;
  }

  cancel(id: string): Job {
    const job = this.findOne(id);

    if (TERMINAL_JOB_STATUSES.includes(job.status)) {
      throw new ConflictException(`Job ${id} is already ${job.status}`);
    }

    job.status = 'cancelled';
    for (const check of job.checks) {
      if (check.status === 'pending') {
        check.status = 'cancelled';
      }
    }

    this.processor.stop(id);
    return job;
  }
}
