import { NestFactory } from '@nestjs/core';
import { ValidationPipe, SwaggerModule, DocumentBuilder } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  
  // Global prefix
  app.setGlobalPrefix('api');
  
  // Global validation
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Throttler
  app.useGlobalGuards(new ThrottlerGuard());

  
  // Swagger docs
  const config = new DocumentBuilder()
    .setTitle('PAYO API')
    .setDescription('Wallet-to-wallet QR payment system')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);
  
  await app.listen(process.env.PORT || 3000);
  console.log(`PAYO API running on http://localhost:${process.env.PORT || 3000}/api`);
}
bootstrap();


