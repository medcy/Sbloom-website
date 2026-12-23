import { AsyncLocalStorage } from 'node:async_hooks';

const requestStorage = new AsyncLocalStorage<Request>();

export function runWithRequest<T>(request: Request, fn: () => Promise<T> | T): Promise<T> | T {
  return requestStorage.run(request, fn);
}

export function getCurrentRequest(): Request | undefined {
  return requestStorage.getStore();
}
