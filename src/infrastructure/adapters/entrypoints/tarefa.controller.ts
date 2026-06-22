import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';

import { EnviarTarefaParaRevisaoUseCase } from '../../../application/use-cases/enviar-tarefa-para-revisao.use-case';
import { CriarTarefaDto } from './criar-tarefa.dto';
import { CriarTarefaUseCase } from '../../../application/use-cases/criar-tarefa.use-case';
import { ListarTarefasUseCase } from '../../../application/use-cases/listar-tarefas.use-case';
import { ConcluirTarefaUseCase } from '../../../application/use-cases/concluir-tarefa.use-case';
import { JwtAuthGuard } from '../../http/auth/guards/jwt-auth.guard';

export interface RequestWithUser extends Request {
  user: {
    id: string;
    email?: string;
  };
}

@Controller('tarefas')
@UseGuards(JwtAuthGuard)
export class TarefaController {
  constructor(
    private readonly enviarTarefaService: EnviarTarefaParaRevisaoUseCase,
    private readonly criarTarefaService: CriarTarefaUseCase,
    private readonly listarTarefaService: ListarTarefasUseCase,
    private readonly concluirTarefaService: ConcluirTarefaUseCase,
  ) {}

  @Post()
  public async criar(@Body() dto: CriarTarefaDto, @Req() req: RequestWithUser) {
    if (!req.user || !req.user.id) {
      throw new Error('Usuário não autenticado');
    }
    const usuarioIdSeguro = req.user.id;

    return this.criarTarefaService.executar({
      titulo: dto.titulo,
      descricao: dto.descricao,
      usuarioId: usuarioIdSeguro,
    });
  }

  @Get()
  public async listar(@Req() req: RequestWithUser) {
    if (!req.user || !req.user.id) {
      throw new Error('Usuário não autenticado');
    }
    const usuarioIdSeguro = req.user.id;

    return this.listarTarefaService.executar(usuarioIdSeguro);
  }

  @Patch(':id/revisao')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async enviarParaRevisao(@Param('id', ParseUUIDPipe) id: string) {
    return await this.enviarTarefaService.executar(id);
  }

  @Patch(':id/conclusao')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async concluir(@Param('id', ParseUUIDPipe) id: string) {
    return this.concluirTarefaService.executar(id);
  }
}
