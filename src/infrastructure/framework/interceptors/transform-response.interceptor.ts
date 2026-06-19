import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

export type ResponseType<T> = {
  status: boolean;
  dados: T;
};

@Injectable()
export class TransformResponseInterceptor<T> implements NestInterceptor<
  T,
  ResponseType<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<ResponseType<T>> {
    return next.handle().pipe(
      map((dadosBrutos) => {
        return {
          status: true,
          dados: dadosBrutos,
        };
      }),
    );
  }
}
