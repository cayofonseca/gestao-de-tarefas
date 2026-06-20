import { Injectable } from '@nestjs/common';
import { ITokenProvider } from '../../../domain/ports/token-provider.interface';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtTokenAdapter implements ITokenProvider {
  constructor(private readonly jwtService: JwtService) {}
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
}
