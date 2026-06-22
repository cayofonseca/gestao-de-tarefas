import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { GlobalExceptionFilter } from './infrastructure/framework/filters/global-exception.filter';
import { TransformResponseInterceptor } from './infrastructure/framework/interceptors/transform-response.interceptor';

async function bootstrap() {
  const dominiosPermitidos = ['http://localhost:3000'];
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new TransformResponseInterceptor());
  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || dominiosPermitidos.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Bloqueado pelas políticas de CORS'));
      }
    },
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
