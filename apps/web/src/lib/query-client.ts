import { QueryClient } from '@tanstack/react-query';

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      // API は同じ Mac の中にあるので、ネットにつながっていなくても呼び出す
      queries: { networkMode: 'always', retry: 1 },
      mutations: { networkMode: 'always' },
    },
  });
}
