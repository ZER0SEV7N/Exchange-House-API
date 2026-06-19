import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './infrastructure/http/filters/GlobalExceptionFilter';
import { TransformResponseInterceptor } from './infrastructure/http/interceptors/TransformResponseInterceptor';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Automáticamente elimina propiedades no definidas en el DTO (Seguridad extra)
      forbidNonWhitelisted: true, // Lanza error si envían propiedades que no existen
      transform: true, // Transforma automáticamente los payloads a las clases de los DTOs
    }),
  );
  
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new TransformResponseInterceptor()); // Agregar el interceptor global para transformar las respuestas
  app.enableCors(); // Habilitar CORS para permitir solicitudes desde el frontend

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
