import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS so the frontend can communicate with the backend
  app.enableCors();

  // Enable global validation pipe to enforce DTO rules
  app.useGlobalPipes(new ValidationPipe());

  // Set a global prefix for all API routes (e.g., /api/invoices)
  app.setGlobalPrefix('api');

  // Listen on port 3001
  await app.listen(3001);
}
bootstrap();