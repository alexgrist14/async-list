import { Injectable } from '@nestjs/common';
import { config } from '../config';

export interface UrlCheckResult {
  httpStatus: number | null;
  error: string | null;
}

const HEAD_NOT_SUPPORTED = [405, 501];

const describeError = (error: unknown): string => {
  if (error instanceof DOMException && error.name === 'TimeoutError') {
    return `Request timed out after ${config.requestTimeoutMs} ms`;
  }

  if (error instanceof Error) {
    const cause = error.cause as { code?: string } | undefined;
    return cause?.code ? `${error.message} (${cause.code})` : error.message;
  }

  return 'Unknown error';
};

@Injectable()
export class UrlCheckerService {
  async check(url: string): Promise<UrlCheckResult> {
    try {
      let response = await this.request(url, 'HEAD');

      if (HEAD_NOT_SUPPORTED.includes(response.status)) {
        response = await this.request(url, 'GET');
      }

      if (response.status >= 400) {
        return { httpStatus: response.status, error: `HTTP ${response.status}` };
      }

      return { httpStatus: response.status, error: null };
    } catch (error) {
      return { httpStatus: null, error: describeError(error) };
    }
  }

  private request(url: string, method: 'HEAD' | 'GET'): Promise<Response> {
    return fetch(url, {
      method,
      redirect: 'follow',
      signal: AbortSignal.timeout(config.requestTimeoutMs),
    });
  }
}
