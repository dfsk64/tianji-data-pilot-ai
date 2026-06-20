import { UserInfo } from "src/tianji.data.pilot.ai.domain/models/userinfo";

export interface IUserDomainService {
    save(userInfo: UserInfo): Promise<boolean>;
    getUserInfo(username: string): Promise<UserInfo>;
}