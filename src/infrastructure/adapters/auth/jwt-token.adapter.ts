import { Injectable } from '@nestjs/common';
import { ITokenProvider } from '../../../domain/ports/token-provider.interface';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtTokenAdapter implements ITokenProvider {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}
  async gerarToken(
    usuarioId: string,
    email: string,
    role: string,
  ): Promise<string> {
    const payload = {
      sub: usuarioId,
      email,
      role,
    };

    return await this.jwtService.signAsync(payload);
  }

  async gerarRefreshToken(
    id: string,
    email: string,
    role: string,
  ): Promise<string> {
    const payload = {
      sub: id,
      email,
      role,
    };

    return this.jwtService.signAsync(payload, {
      expiresIn: this.configService.get('JWT_REFRESH_EXPIRES_IN') || '7d',
    });
  }

  async decodificarToken(token: string): Promise<any> {
    return this.jwtService.verifyAsync(token);
  }
}
