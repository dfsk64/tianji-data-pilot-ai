import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './tianji.data.pilot.ai.interfaces/modules/user.module';
import { UserEntity } from './tianji.data.pilot.ai.infrastructure/entities/user.entity';
import { RedisModule } from './tianji.data.pilot.ai.shared/redis/redis.module';
import { PinoModule } from './tianji.data.pilot.ai.shared/pino/pino.module';
import databaseConfig from './tianji.data.pilot.ai.shared/configurations/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig],
      envFilePath: [`.env.${process.env.NODE_ENV ?? 'development'}`, '.env'],
      expandVariables: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const dbConfig = configService.get('database');
        return {
          type: 'mysql',
          host: dbConfig.host,
          port: dbConfig.port,
          username: dbConfig.username,
          password: dbConfig.password,
          database: dbConfig.database,
          entities: [UserEntity],
          synchronize: dbConfig.synchronize,
          logging: dbConfig.logging,
        };
      },
    }),
    PinoModule,
    RedisModule,
    UserModule,
  ],
})
export class AppModule {}
