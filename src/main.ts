import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './infrastructure/http/filters/GlobalExceptionFilter';
import { TransformResponseInterceptor } from './infrastructure/http/interceptors/TransformResponseInterceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new TransformResponseInterceptor()); // Agregar el interceptor global para transformar las respuestas
  app.enableCors(); // Habilitar CORS para permitir solicitudes desde el frontend

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
