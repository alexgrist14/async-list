const toInt = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.trunc(parsed) : fallback;
};

export const config = {
  port: toInt(process.env.PORT, 3000),
  maxUrlsPerJob: toInt(process.env.MAX_URLS_PER_JOB, 200),
  concurrencyPerJob: toInt(process.env.CONCURRENCY_PER_JOB, 5),
  requestTimeoutMs: toInt(process.env.REQUEST_TIMEOUT_MS, 10_000),
  minDelayMs: toInt(process.env.MIN_DELAY_MS, 0),
  maxDelayMs: toInt(process.env.MAX_DELAY_MS, 10_000),
};
