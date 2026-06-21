import { Inject, Injectable } from '@nestjs/common';
import type { IHashProvider } from '../../domain/ports/hash-provider.port.interface';
import type { IUsuarioRepository } from '../../domain/ports/usuario-repository.interface';
import { type ITokenProvider } from '../../domain/ports/token-provider.interface';
import { CredenciaisInvalidasError } from '../../domain/exceptions/credenciais-invalidas.error';
import { TokenExpiredError } from '@nestjs/jwt';

@Injectable()
export class RefreshTokenUseCase {
  constructor(
    @Inject('IHashProvider')
    private readonly hashProvider: IHashProvider,
    @Inject('IUsuarioRepository')
    private readonly usuarioRepository: IUsuarioRepository,
    @Inject('ITokenProvider')
    private readonly tokenProvider: ITokenProvider,
  ) {}
  async executar(refreshToken: string) {
    const { sub, email, role } =
      await this.tokenProvider.decodificarToken(refreshToken);

    const user = await this.usuarioRepository.buscarPorEmail(email);

    if (!user) {
      throw new CredenciaisInvalidasError();
    }

    const hashRefreshToken = user.getRefreshTokenHash();
    if (!hashRefreshToken) {
      throw new CredenciaisInvalidasError();
    }

    const isHashMatch = await this.hashProvider.comparar(
      refreshToken,
      hashRefreshToken,
    );

    if (!isHashMatch) {
      throw new CredenciaisInvalidasError();
    }

    const novoAccessToken = await this.tokenProvider.gerarToken(
      sub,
      email,
      role,
    );
    const novoRefreshToken = await this.tokenProvider.gerarRefreshToken(
      sub,
      email,
      role,
    );
    const novoHashRefreshToken =
      await this.hashProvider.gerarSenha(novoRefreshToken);

    user.setRefreshTokenHash(novoHashRefreshToken);

    await this.usuarioRepository.salvar(user);

    return {
      access_token: novoAccessToken,
      refresh_token: novoRefreshToken,
    };
  }
}
