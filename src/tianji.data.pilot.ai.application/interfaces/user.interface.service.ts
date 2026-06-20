import { UserInfo } from "src/tianji.data.pilot.ai.domain/models/userinfo";

export interface IUserService {
    getUserInfo(username: string): Promise<UserInfo>;
    save(userInfo: UserInfo): Promise<boolean>;
}