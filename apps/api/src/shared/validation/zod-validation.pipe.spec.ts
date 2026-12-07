import { describe, it, expect } from '@jest/globals';
import { z } from 'zod';
import { ZodValidationPipe } from './zod-validation.pipe.js';
import { DomainError } from '../errors/domain.error.js';

describe('ZodValidationPipe', () => {
  it('should pass valid data through', () => {
    const schema = z.object({ name: z.string() });
    const pipe = new ZodValidationPipe(schema);

    const result = pipe.transform({ name: 'test' });

    expect(result).toEqual({ name: 'test' });
  });

  it('should throw DomainError on validation failure', () => {
    const schema = z.object({ name: z.string() });
    const pipe = new ZodValidationPipe(schema);

    expect(() => pipe.transform({ name: 123 })).toThrow(DomainError);
  });

  it('should include validation issues in error details', () => {
    const schema = z.object({
      name: z.string(),
      age: z.number(),
    });
    const pipe = new ZodValidationPipe(schema);

    try {
      pipe.transform({ name: 123, age: 'twenty' });
    } catch (error) {
      if (error instanceof DomainError) {
        expect(error.code).toBe('VALIDATION_ERROR');
        expect(error.kind).toBe('validation');
        expect(error.details).toBeDefined();
        expect(Array.isArray(error.details?.issues)).toBe(true);
      } else {
        throw error;
      }
    }
  });
});
