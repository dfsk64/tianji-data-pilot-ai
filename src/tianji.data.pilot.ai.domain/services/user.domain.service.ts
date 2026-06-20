import { BizCodeEnum } from "src/tianji.data.pilot.ai.shared/enumerations/biz.code.enum";
import { IUserDomainService } from "../interfaces/services/user.domain.interface";
import { UserInfo } from "../models/userinfo";
import { UserDomainException } from "src/tianji.data.pilot.ai.shared/exceptions/user.domian.exception";
import { StringExtension } from "src/tianji.data.pilot.ai.shared/extensions/string.extension";
import { Inject, Injectable } from "@nestjs/common";
import type { IUserRepository } from "../interfaces/repositories/user.interface.repository";

@Injectable()
export class UserDomainService implements IUserDomainService {

    constructor(
        @Inject('IUserRepository')
        private readonly userRepository: IUserRepository,
    ) { }

    async getUserInfo(username: string): Promise<UserInfo> {
        const entity  = await this.userRepository.findOneByUsername(username);
        if (entity == null) {
            throw new UserDomainException(BizCodeEnum.USER_DOMAIN_NOT_FOUND, "用户名不存在");
        }
        return new UserInfo(entity.id, entity.username, entity.email);
    }

    async save(userInfo: UserInfo) : Promise<boolean>{
        if (userInfo == null) {
            throw new UserDomainException(BizCodeEnum.USER_DOMAIN_NOT_FOUND, "用户信息不存在");
        }

        if (StringExtension.isNullOrEmpty(userInfo.username)) {
            throw new UserDomainException(BizCodeEnum.USER_DOMAIN_USERNAME_EMPTY, "用户名不能为空");
        }

        const user = await this.userRepository.save(userInfo);
        return user != null;
    }

}