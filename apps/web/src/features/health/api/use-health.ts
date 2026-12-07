import { useQuery } from '@tanstack/react-query';
import { healthResponseSchema } from '@flips/contracts';
import { getJson } from '@/shared/api/http-client';
import { healthKeys } from './health-keys';

export function useHealth() {
  return useQuery({
    queryKey: healthKeys.status(),
    queryFn: () => getJson('/api/health', healthResponseSchema),
  });
}
