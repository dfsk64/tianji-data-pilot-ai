import { Body, Controller, Get, Inject, Post, Query } from '@nestjs/common';
import type { IUserService } from '../../tianji.data.pilot.ai.application/interfaces/user.interface.service';
import { UserInfo } from 'src/tianji.data.pilot.ai.domain/models/userinfo';

@Controller('user')
export class UserController {
  constructor(
    @Inject('IUserService')
    private readonly userService: IUserService,
  ) { }

  @Get('getUserInfo')
  async getUserInfo(@Query('username') username: string) {
    return this.userService.getUserInfo(username);
  }

  @Post('save')
  async save(@Body() userInfo: UserInfo) {
    return this.userService.save(userInfo);
  }
}
