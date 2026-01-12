import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Global validation pipe ekle
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // DTO'da tanımlı olmayan property'leri otomatik siler
      forbidNonWhitelisted: true, // DTO'da tanımlı olmayan property'ler varsa hata verir
      transform: true, // Gelen verileri otomatik olarak DTO tipine dönüştürür
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
  console.log(`🚀 Uygulama http://localhost:${process.env.PORT ?? 3000} adresinde çalışıyor`);
}
bootstrap();
