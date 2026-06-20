import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AutenticarUsuarioUseCase } from '../../../application/use-cases/autenticar-usuario.use-case';
import { CredenciaisInvalidasError } from '../../../domain/exceptions/credenciais-invalidas.error';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly useCase: AutenticarUsuarioUseCase) {
    super({
      usernameField: 'email',
      passwordField: 'senha',
    });
  }
  async validate(email: string, password: string): Promise<string> {
    try {
      const result = await this.useCase.executar(email, password);
      return result;
    } catch (error) {
      if (error instanceof CredenciaisInvalidasError) {
        throw new UnauthorizedException();
      } else {
        throw error;
      }
    }
  }
}
