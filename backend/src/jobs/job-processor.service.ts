import { Injectable, Logger } from '@nestjs/common';
import { runWithConcurrency } from '../common/concurrency';
import { delay, randomDelayMs } from '../common/delay';
import { config } from '../config';
import { Job, UrlCheck } from './job.types';
import { UrlCheckerService } from './url-checker.service';

@Injectable()
export class JobProcessorService {
  private readonly logger = new Logger(JobProcessorService.name);
  private readonly running = new Map<string, AbortController>();

  constructor(private readonly urlChecker: UrlCheckerService) {}

  start(job: Job): void {
    if (this.running.has(job.id)) {
      return;
    }

    const controller = new AbortController();
    this.running.set(job.id, controller);

    void this.run(job, controller.signal).finally(() => {
      this.running.delete(job.id);
    });
  }

  stop(jobId: string): void {
    this.running.get(jobId)?.abort();
  }

  private async run(job: Job, signal: AbortSignal): Promise<void> {
    job.status = 'in_progress';
    job.startedAt = new Date();

    try {
      await runWithConcurrency(
        job.checks,
        config.concurrencyPerJob,
        (check) => this.processCheck(check, signal),
        () => signal.aborted,
      );

      if (job.status === 'in_progress') {
        job.status = 'completed';
      }
    } catch (error) {
      this.logger.error(`Job ${job.id} failed`, error instanceof Error ? error.stack : error);
      job.status = 'failed';
    } finally {
      job.finishedAt = new Date();
    }
  }

  private async processCheck(check: UrlCheck, signal: AbortSignal): Promise<void> {
    check.status = 'in_progress';
    check.startedAt = new Date();

    const result = await this.urlChecker.check(check.url);
    await delay(randomDelayMs(config.minDelayMs, config.maxDelayMs), signal);

    check.httpStatus = result.httpStatus;
    check.error = result.error;
    check.status = result.error ? 'error' : 'success';
    check.finishedAt = new Date();
  }
}
