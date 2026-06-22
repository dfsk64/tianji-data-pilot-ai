import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
import { pinoProvider } from './pino.providers';

@Module({
  imports: [
    ConfigModule,
    LoggerModule.forRootAsync(pinoProvider()),
  ],
  exports: [LoggerModule],
})
export class PinoModule {}