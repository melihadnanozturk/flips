export type DomainErrorKind =
  | 'not_found'
  | 'conflict'
  | 'validation'
  | 'forbidden'
  | 'unauthorized'
  | 'internal_error';

export class DomainError extends Error {
  constructor(
    public readonly code: string,
    public readonly kind: DomainErrorKind,
    message: string,
    public readonly details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'DomainError';
  }
}
