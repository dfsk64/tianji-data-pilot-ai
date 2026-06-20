import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from '../controllers/user.controllers';
import { UserService } from '../../tianji.data.pilot.ai.application/services/user.services';
import { UserDomainService } from '../../tianji.data.pilot.ai.domain/services/user.domain.service';
import { UserRepository } from '../../tianji.data.pilot.ai.infrastructure/repositories/user.repository';
import { UserEntity } from '../../tianji.data.pilot.ai.infrastructure/entities/user.entity';
import { CacheService } from 'src/tianji.data.pilot.ai.infrastructure/services/cache.service';
import { RedisModule } from '../../tianji.data.pilot.ai.shared/redis/redis.module';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity]), RedisModule],
  controllers: [UserController],
  providers: [
    {
      provide: 'IUserService',
      useClass: UserService,
    },
    {
      provide: 'IUserDomainService',
      useClass: UserDomainService,
    },
    {
      provide: 'IUserRepository',
      useClass: UserRepository,
    },
    {
      provide: 'ICacheService',
      useClass: CacheService,
    }
  ],
  exports: ['IUserService'],
})
export class UserModule {}
