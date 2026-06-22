import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './tianji.data.pilot.ai.interfaces/filters/global.exception.filter';
import { PinoLogger } from 'nestjs-pino';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = await app.resolve(PinoLogger);

  app.setGlobalPrefix('api');
  app.useGlobalFilters(new GlobalExceptionFilter(logger));
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
