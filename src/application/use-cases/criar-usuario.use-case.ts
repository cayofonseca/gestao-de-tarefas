import { Inject, Injectable } from '@nestjs/common';
import { Usuario } from '../../domain/entities/usuario.entity';
import { UsuarioExisteError } from '../../domain/exceptions/usuario-existe.error';
import type { IHashProvider } from '../../domain/ports/hash-provider.port.interface';
import type { IUsuarioRepository } from '../../domain/ports/usuario-repository.interface';
import * as crypto from 'crypto';

@Injectable()
export class CriarUsuarioUseCase {
  constructor(
    @Inject('IUsuarioRepository')
    private readonly userRepository: IUsuarioRepository,
    @Inject('IHashProvider')
    private readonly hashProvider: IHashProvider,
  ) {}

  async executar(
    email: string,
    senha: string,
  ): Promise<{ id: string; email: string }> {
    const user = await this.userRepository.buscarPorEmail(email);
    if (user) {
      throw new UsuarioExisteError();
    }

    const senhaHasheada = await this.hashProvider.gerarSenha(senha);
    const id = crypto.randomUUID();

    const novoUsuario = new Usuario(id, email, senhaHasheada);

    await this.userRepository.salvar(novoUsuario);

    return {
      id: novoUsuario.getId(),
      email: novoUsuario.getEmail(),
    };
  }
}
