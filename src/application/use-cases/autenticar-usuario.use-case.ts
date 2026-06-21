import type { IHashProvider } from '../../domain/ports/hash-provider.port.interface';
import type { IUsuarioRepository } from '../../domain/ports/usuario-repository.interface';
import type { ITokenProvider } from '../../domain/ports/token-provider.interface';
import { CredenciaisInvalidasError } from '../../domain/exceptions/credenciais-invalidas.error';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class AutenticarUsuarioUseCase {
  constructor(
    @Inject('IUsuarioRepository')
    private readonly usuarioRepository: IUsuarioRepository,
    @Inject('IHashProvider')
    private readonly hashProvider: IHashProvider,
    @Inject('ITokenProvider')
    private readonly tokenProvider: ITokenProvider,
  ) {}

  async executar(
    email: string,
    senhaPlana: string,
  ): Promise<{ access_token: string; refreshToken: string }> {
    const user = await this.usuarioRepository.buscarPorEmail(email);

    if (!user) {
      throw new CredenciaisInvalidasError();
    }

    const senhaDoUsuario = user.getSenha();
    const isPasswordMatch = await this.hashProvider.comparar(
      senhaPlana,
      senhaDoUsuario,
    );
    if (!isPasswordMatch) {
      throw new CredenciaisInvalidasError();
    }

    const accessToken = await this.tokenProvider.gerarToken(
      user.getId(),
      user.getEmail(),
      'User',
    );

    const refreshToken = await this.tokenProvider.gerarRefreshToken(
      user.getId(),
      user.getEmail(),
      'User',
    );

    const hashRefreshToken = await this.hashProvider.gerarSenha(refreshToken);

    user.setRefreshTokenHash(hashRefreshToken);

    await this.usuarioRepository.salvar(user);

    return {
      access_token: accessToken,
      refreshToken: refreshToken,
    };
  }
}
