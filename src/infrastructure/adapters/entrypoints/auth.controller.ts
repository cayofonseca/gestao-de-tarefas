import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { LocalAuthGuard } from '../../http/auth/guards/local-auth.guard';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { LoginDto } from './login.dto';

@Controller('auth')
export class AuthController {
  @UseGuards(ThrottlerGuard, LocalAuthGuard)
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @Post('/login')
  public async login(@Body() loginDto: LoginDto, @Req() req: Request) {
    return {
      access_token: req.user,
    };
  }
}
