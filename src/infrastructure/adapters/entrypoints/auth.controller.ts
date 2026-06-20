import { Controller, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { LocalAuthGuard } from '../../http/auth/guards/local-auth.guard';

@Controller('auth')
export class AuthController {
  @Post('/login')
  @UseGuards(LocalAuthGuard)
  public async login(@Req() req: any) {
    return {
      access_token: req.user,
    };
  }
}
