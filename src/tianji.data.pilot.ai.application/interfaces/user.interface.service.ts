import { UserInfo } from "src/tianji.data.pilot.ai.domain/models/userinfo";
import { BizResult } from "../models/biz.result";

export interface IUserService {
    getUserInfo(username: string): Promise<BizResult<UserInfo>>;
    save(userInfo: UserInfo): Promise<BizResult<boolean>>;
}