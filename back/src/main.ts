import { NestFactory } from '@nestjs/core';
import * as express from 'express';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

require('dotenv').config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use('/stripe/webhook', express.raw({ type: 'application/json' }));
  const cookieParser = require('cookie-parser');

  app.use(cookieParser());
  app.enableCors({
    origin: process.env.URL_REACT,
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      validatorPackage: require('@nestjs/class-validator'),
      transformerPackage: require('@nestjs/class-transformer'),
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('RecipeBook app')
    .setDescription('RecipeBook description')
    .setVersion('0.0.1')
    .addTag('mot')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, documentFactory, {
    jsonDocumentUrl: 'swagger/json',
  });

  await app.listen(process.env.NEST_PORT || 3333, '0.0.0.0');
}
bootstrap();
