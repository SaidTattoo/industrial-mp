import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  
  const app = await NestFactory.create(AppModule);
  
  // Log cuando la aplicación se inicie
  logger.log('🚀 Aplicación NestJS iniciada');
  logger.log('📊 Conectando a la base de datos PostgreSQL...');
  
  await app.listen(process.env.PORT ?? 3000);
  
  logger.log(`🌐 Servidor ejecutándose en http://localhost:${process.env.PORT ?? 3000}`);
}
bootstrap();
