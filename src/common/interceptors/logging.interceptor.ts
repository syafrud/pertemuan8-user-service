import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import type { Request, Response } from 'express';

// Mencatat setiap request beserta status dan waktu prosesnya
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const http = context.switchToHttp();
    const request = http.getRequest<Request>();
    const { method, originalUrl } = request;
    const start = Date.now();

    this.logger.log(`--> ${method} ${originalUrl}`);

    return next.handle().pipe(
      tap({
        next: () => {
          const response = http.getResponse<Response>();
          this.logger.log(
            `<-- ${method} ${originalUrl} ${response.statusCode} - ${Date.now() - start}ms`,
          );
        },
        error: (err: { status?: number }) => {
          this.logger.warn(
            `<-- ${method} ${originalUrl} ${err.status ?? 500} - ${Date.now() - start}ms`,
          );
        },
      }),
    );
  }
}
