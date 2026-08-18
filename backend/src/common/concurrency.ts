export const runWithConcurrency = async <T>(
  items: readonly T[],
  limit: number,
  worker: (item: T) => Promise<void>,
  shouldStop: () => boolean = () => false,
): Promise<void> => {
  let cursor = 0;

  const pullNext = async (): Promise<void> => {
    while (cursor < items.length) {
      if (shouldStop()) {
        return;
      }
      const item = items[cursor];
      cursor += 1;
      await worker(item);
    }
  };

  const workers = Array.from({ length: Math.min(limit, items.length) }, pullNext);
  await Promise.all(workers);
};
