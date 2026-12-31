// Part C2 + I3: main.ts is where the NestJS app starts.
// This file does two jobs from the assignment: turn on validation
// for every request (Part C2) and allow the React app to call the
// API from another origin (Part I3, CORS). Then it starts listening
// on port 3000, which is the address the React fetch calls use.
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// bootstrap = start the app. NestFactory builds the whole NestJS
// application from AppModule (which loads ProductsModule, Part B2).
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

  // Part I1/G1: React calls http://localhost:3000/products,
  // so the API must listen on port 3000.
  await app.listen(3000);
}
bootstrap();
