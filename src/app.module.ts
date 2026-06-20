import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './tianji.data.pilot.ai.interfaces/modules/user.module';
import { UserEntity } from './tianji.data.pilot.ai.infrastructure/entities/user.entity';
import { RedisModule } from './tianji.data.pilot.ai.shared/redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [`.env.${process.env.NODE_ENV ?? 'development'}`, '.env'],
      expandVariables: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 3306),
      username: process.env.DB_USER ?? 'root',
      password: process.env.DB_PASSWORD ?? '123456',
      database: process.env.DB_NAME ?? 'tianji_data_pilot_ai',
      entities: [UserEntity],
      synchronize: true,
    }),
    RedisModule,
    UserModule,
  ],
})
export class AppModule {}
