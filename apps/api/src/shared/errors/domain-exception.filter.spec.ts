import { describe, it, expect } from '@jest/globals';
import { jest } from '@jest/globals';
import { HttpStatus } from '@nestjs/common';
import { DomainExceptionFilter } from './domain-exception.filter.js';
import { DomainError } from './domain.error.js';

describe('DomainExceptionFilter', () => {
  let filter: DomainExceptionFilter;

  beforeEach(() => {
    filter = new DomainExceptionFilter();
  });

  it('should handle DomainError with not_found kind', () => {
    const mockJson = jest.fn();
    const mockStatus = jest.fn().mockReturnValue({ json: mockJson });
    const mockHost = {
      switchToHttp: () => ({
        getResponse: () => ({ status: mockStatus, json: mockJson }),
        getRequest: () => ({}),
      }),
    };
    const error = new DomainError(
      'DECK_NOT_FOUND',
      'not_found',
      'Deck not found',
    );

    filter.catch(error, mockHost as Parameters<DomainExceptionFilter['catch']>[1]);

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
  });

  it('should map conflict to 409', () => {
    const mockJson = jest.fn();
    const mockStatus = jest.fn().mockReturnValue({ json: mockJson });
    const mockHost = {
      switchToHttp: () => ({
        getResponse: () => ({ status: mockStatus, json: mockJson }),
        getRequest: () => ({}),
      }),
    };
    const error = new DomainError('DUPLICATE', 'conflict', 'Already exists');

    filter.catch(error, mockHost as Parameters<DomainExceptionFilter['catch']>[1]);

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.CONFLICT);
  });

  it('should map unauthorized to 401', () => {
    const mockJson = jest.fn();
    const mockStatus = jest.fn().mockReturnValue({ json: mockJson });
    const mockHost = {
      switchToHttp: () => ({
        getResponse: () => ({ status: mockStatus, json: mockJson }),
        getRequest: () => ({}),
      }),
    };
    const error = new DomainError('UNAUTHORIZED', 'unauthorized', 'Invalid token');

    filter.catch(error, mockHost as Parameters<DomainExceptionFilter['catch']>[1]);

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.UNAUTHORIZED);
  });

  it('should handle unknown errors with 500', () => {
    const mockJson = jest.fn();
    const mockStatus = jest.fn().mockReturnValue({ json: mockJson });
    const mockHost = {
      switchToHttp: () => ({
        getResponse: () => ({ status: mockStatus, json: mockJson }),
        getRequest: () => ({}),
      }),
    };
    const error = new Error('Unknown error');

    filter.catch(error, mockHost as Parameters<DomainExceptionFilter['catch']>[1]);

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
  });
});
