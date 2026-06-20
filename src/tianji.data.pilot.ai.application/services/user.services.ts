import { Inject, Injectable } from '@nestjs/common';
import { UserInfo } from 'src/tianji.data.pilot.ai.domain/models/userinfo';
import { IUserService } from '../interfaces/user.interface.service';
import type { IUserDomainService } from 'src/tianji.data.pilot.ai.domain/interfaces/services/user.domain.interface';
import type { ICacheService } from '../interfaces/cache.interface.service';

@Injectable()
export class UserService implements IUserService {
  constructor(
    @Inject('IUserDomainService') private readonly userDomainService: IUserDomainService,
    @Inject('ICacheService') private readonly cacheService: ICacheService,
  ) { }

  async getUserInfo(username: string): Promise<UserInfo> {
    const cacheKey = `user:${username}`;
    const cacheValue = await this.cacheService.get(cacheKey);
    if (cacheValue != null) {
      console.log('从缓存获取到用户信息');
      return JSON.parse(cacheValue);
    }

    console.log('从数据库获取用户信息');
    const userInfo = await this.userDomainService.getUserInfo(username);
    await this.cacheService.set(cacheKey, JSON.stringify(userInfo), 60 * 5);
    return userInfo;
  }

  async save(userInfo: UserInfo): Promise<boolean> {
    return await this.userDomainService.save(userInfo);
  }
}
