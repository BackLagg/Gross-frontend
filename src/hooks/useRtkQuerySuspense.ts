import { store } from '@/store';
import { api } from '@/store/api';

type EndpointName = keyof typeof api.endpoints;

const pendingPromises = new Map<string, Promise<unknown>>();

function getCacheKey(endpointName: EndpointName, arg: unknown) {
  return `${endpointName}:${JSON.stringify(arg ?? null)}`;
}

/**
 * Bridges RTK Query loading state to React Suspense.
 */
export function useRtkQuerySuspense<TData>(
  query: {
    data?: TData;
    isLoading: boolean;
    isUninitialized: boolean;
    isError: boolean;
    error?: unknown;
  },
  endpointName: EndpointName,
  arg: unknown,
): TData {
  if (query.isError) {
    throw query.error ?? new Error('Query failed');
  }

  if (query.isLoading || query.isUninitialized || query.data === undefined) {
    const cacheKey = getCacheKey(endpointName, arg);

    if (!pendingPromises.has(cacheKey)) {
      pendingPromises.set(
        cacheKey,
        new Promise((resolve, reject) => {
          const unsubscribe = store.subscribe(() => {
            const selector = api.endpoints[endpointName].select(arg as never);
            const state = selector(store.getState());

            if (state.isSuccess && state.data !== undefined) {
              pendingPromises.delete(cacheKey);
              unsubscribe();
              resolve(state.data);
            }

            if (state.isError) {
              pendingPromises.delete(cacheKey);
              unsubscribe();
              reject(state.error);
            }
          });
        }),
      );
    }

    throw pendingPromises.get(cacheKey);
  }

  return query.data;
}
