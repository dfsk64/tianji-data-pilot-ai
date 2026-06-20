import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../entities/user.entity';
import { IUserRepository } from '../../tianji.data.pilot.ai.domain/interfaces/repositories/user.interface.repository';
import { UserInfo } from 'src/tianji.data.pilot.ai.domain/models/userinfo';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly repository: Repository<UserEntity>,
  ) { }

  async findAll(): Promise<UserInfo[]> {
    const userEntities = await this.repository.find();
    return userEntities.map(userEntity => new UserInfo(userEntity.id, userEntity.username, userEntity.email));
  }

  async findOne(id: number): Promise<UserInfo | null> {
    const entity = await this.repository.findOneBy({ id });
    if (!entity) return null;
    return new UserInfo(entity.id, entity.username, entity.email);
  }

  async findOneByUsername(username: string): Promise<UserInfo | null> {
    const entity = await this.repository.findOneBy({ username });
    if (!entity) return null;
    return new UserInfo(entity.id, entity.username, entity.email);
  }

  async save(user: UserInfo): Promise<UserInfo> {
    const entity = new UserEntity();
    entity.username = user.username;
    entity.email = user.email;

    const savedEntity = await this.repository.save(entity);
    return new UserInfo(savedEntity.id, savedEntity.username, savedEntity.email);
  }
}
