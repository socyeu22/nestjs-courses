/*
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
*/
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // ← TỰ ĐỘNG TRANSFORM DATA TYPES
      whitelist: true, // ← LOẠI BỎ CÁC FIELD KHÔNG CÓ TRONG DTO
      forbidNonWhitelisted: true, // ← BÁO LỖI NẾU CÓ FIELD THỪA
    }),
  );

  await app.listen(3000);
}
bootstrap();
