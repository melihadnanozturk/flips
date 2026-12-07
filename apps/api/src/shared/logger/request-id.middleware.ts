import { randomUUID } from 'node:crypto';
import { AsyncLocalStorage } from 'node:async_hooks';

export const requestIdStorage = new AsyncLocalStorage<string>();

export function createRequestIdMiddleware() {
  return (req: unknown, res: unknown, next: unknown) => {
    const reqObj = req as { get: (key: string) => string | undefined };
    const resObj = res as { setHeader: (key: string, value: string) => void };
    const nextFn = next as () => void;

    const requestId = (reqObj.get('x-request-id')) || randomUUID();
    resObj.setHeader('x-request-id', requestId);

    requestIdStorage.run(requestId, () => {
      nextFn();
    });
  };
}
