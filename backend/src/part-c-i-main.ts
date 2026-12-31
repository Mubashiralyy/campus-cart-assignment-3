// Part C2 + I3: the two main.ts lines the assignment asks for.
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Part C2: validate every incoming body against its DTO.
  // whitelist strips unknown fields, transform converts types.
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true }),
  );

  // Part I3: CORS. The browser blocks the React app on
  // http://localhost:5173 from calling the API on http://localhost:3000
  // because they are different origins; this line allows that origin.
  app.enableCors({ origin: 'http://localhost:5173' });

  await app.listen(3000);
}
bootstrap();
