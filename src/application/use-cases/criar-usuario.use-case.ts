import { Usuario } from '../../domain/entities/usuario.entity';
import { UsuarioExisteError } from '../../domain/exceptions/usuario-existe.error';
import { IHashProvider } from '../../domain/ports/hash-provider.port.interface';
import { IUsuarioRepository } from '../../domain/ports/usuario-repository.interface';
import { CriarUsuarioDto } from '../../infrastructure/adapters/entrypoints/criar-usuario.dto';
import * as crypto from 'crypto';

export class CriarUsuarioUseCase {
  constructor(
    private readonly userRepository: IUsuarioRepository,
    private readonly hashProvider: IHashProvider,
  ) {}

  async executar(dto: CriarUsuarioDto) {
    const user = await this.userRepository.buscarPorEmail(dto.email);
    if (user) {
      throw new UsuarioExisteError();
    }

    const senhaHasheada = await this.hashProvider.gerarSenha(dto.senha);
    const id = crypto.randomUUID();

    const novoUsuario = new Usuario(id, dto.email, senhaHasheada);

    await this.userRepository.salvar(novoUsuario);
  }
}
