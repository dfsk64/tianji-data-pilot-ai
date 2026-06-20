import { UserInfo } from 'src/tianji.data.pilot.ai.domain/models/userinfo';

export interface IUserRepository {
  findAll(): Promise<UserInfo[]>;
  findOne(id: number): Promise<UserInfo | null>;
  findOneByUsername(username: string): Promise<UserInfo | null>;
  save(user: UserInfo): Promise<UserInfo>;
}
