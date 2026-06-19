import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { DomainError } from '../../../domain/exceptions/domain.error';
import { TarefaNaoEncontrada } from '../../../domain/exceptions/tarefa-nao-encontrada.error';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly errorStatusMap: Record<string, HttpStatus> = {
    TarefaNaoEncontrada: HttpStatus.NOT_FOUND,
  };
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();
    const url = request.url;
    let message = 'Erro interno do servidor';

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;

    const isHttpException = exception instanceof HttpException;

    if (isHttpException) {
      statusCode = exception.getStatus();

      const messageResponse = exception.getResponse();
      typeof messageResponse === 'string'
        ? (message = messageResponse)
        : (message = (messageResponse as any).message);
    } else if (exception instanceof DomainError) {
      message = exception.message;
      statusCode =
        this.errorStatusMap['exception.name'] || HttpStatus.BAD_REQUEST;
    }

    response.status(statusCode).json({
      status: false,
      url,
      date: new Date().toISOString(),
      message,
    });
  }
}
