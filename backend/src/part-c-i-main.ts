// Part C2 + I3: main.ts starts the NestJS app on port 3000.
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Part C2: check every request body with its DTO rules.
  // whitelist removes extra fields, transform fixes types.
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true }),
  );

  // Part I3: allow React (localhost:5173) to call this API.
  // Without this line the browser blocks it (CORS problem).
  app.enableCors({ origin: 'http://localhost:5173' });

  await app.listen(3000);
}
bootstrap();
