import { Body, Controller, Post } from '@nestjs/common';
import { CriarUsuarioDto } from './criar-usuario.dto';
import { CriarUsuarioUseCase } from '../../../application/use-cases/criar-usuario.use-case';
import { Usuario } from '../../../domain/entities/usuario.entity';

@Controller('usuarios')
export class UsuarioController {
  constructor(private readonly criarUsuarioUseCase: CriarUsuarioUseCase) {}

  @Post('/register')
  public async register(
    @Body() criarUsuarioDto: CriarUsuarioDto,
  ): Promise<{ id: string; email: string }> {
    const novoUsuario = await this.criarUsuarioUseCase.executar(
      criarUsuarioDto.email,
      criarUsuarioDto.senha,
    );

    return novoUsuario;
  }
}
