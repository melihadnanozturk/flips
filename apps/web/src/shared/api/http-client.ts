import { z } from 'zod';
import { ApiError } from './api-error';

export async function getJson<T>(
  path: string,
  schema: z.ZodSchema<T>,
): Promise<T> {
  try {
    const response = await fetch(path);
    const json = await response.json();

    if (!response.ok) {
      const errorData = json?.error;
      if (
        errorData &&
        typeof errorData === 'object' &&
        'code' in errorData &&
        'message' in errorData
      ) {
        throw new ApiError(
          response.status,
          String(errorData.code),
          String(errorData.message),
          errorData.details as Record<string, unknown> | undefined,
        );
      }
      throw new ApiError(
        response.status,
        `HTTP_${response.status}`,
        `HTTP ${response.status}`,
      );
    }

    const parsed = schema.parse(json);
    return parsed;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof z.ZodError) {
      throw new ApiError(0, 'INVALID_RESPONSE', 'Invalid response format');
    }
    throw new ApiError(0, 'NETWORK_ERROR', 'Network error');
  }
}
