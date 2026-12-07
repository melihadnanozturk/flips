import {
  Catch,
  HttpException,
  HttpStatus,
  Logger,
  type ExceptionFilter,
  type ArgumentsHost,
} from '@nestjs/common';
import { DomainError, type DomainErrorKind } from './domain.error.js';

const kindToStatus: Record<DomainErrorKind, number> = {
  not_found: HttpStatus.NOT_FOUND,
  conflict: HttpStatus.CONFLICT,
  validation: HttpStatus.BAD_REQUEST,
  forbidden: HttpStatus.FORBIDDEN,
  unauthorized: HttpStatus.UNAUTHORIZED,
  internal_error: HttpStatus.INTERNAL_SERVER_ERROR,
};

@Catch()
export class DomainExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('DomainExceptionFilter');

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse() as unknown;

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let code = 'INTERNAL_ERROR';
    let message = 'An unexpected error occurred';
    let details: Record<string, unknown> | undefined;

    if (exception instanceof DomainError) {
      status = kindToStatus[exception.kind];
      code = exception.code;
      message = exception.message;
      details = exception.details;
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const httpResponse = exception.getResponse();
      if (typeof httpResponse === 'object') {
        const obj = httpResponse as Record<string, unknown>;
        code = obj.error as string;
        message = obj.message as string;
      } else {
        code = exception.name;
        message = httpResponse as string;
      }
    } else {
      this.logger.error(
        `Unhandled error: ${exception instanceof Error ? exception.message : String(exception)}`,
        exception instanceof Error ? exception.stack : undefined,
      );
    }

    const resObj = response as { status: (code: number) => { json: (body: unknown) => void } };
    resObj.status(status).json({
      error: {
        code,
        message,
        ...(details && { details }),
      },
    });
  }
}
