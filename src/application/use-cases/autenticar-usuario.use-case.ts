import { IHashProvider } from '../../domain/ports/hash-provider.port.interface';
import { IUsuarioRepository } from '../../domain/ports/usuario-repository.interface';
import { ITokenProvider } from '../../domain/ports/token-provider.interface';
import { CredenciaisInvalidasError } from '../../domain/exceptions/credenciais-invalidas.error';

export class AutenticarUsuarioUseCase {
  constructor(
    private readonly usuarioRepository: IUsuarioRepository,
    private readonly hashProvider: IHashProvider,
    private readonly tokenProvider: ITokenProvider,
  ) {}

  async executar(email: string, senhaPlana: string): Promise<string> {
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

    const token = await this.tokenProvider.gerarToken(
      user.getId(),
      user.getEmail(),
      'User',
    );

    return token;
  }
}
