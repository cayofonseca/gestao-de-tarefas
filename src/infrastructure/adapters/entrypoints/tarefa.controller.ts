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
} from '@nestjs/common';
import { EnviarTarefaParaRevisaoUseCase } from '../../../application/use-cases/enviar-tarefa-para-revisao.use-case';
import { CriarTarefaDto } from './criar-tarefa.dto';
import { CriarTarefaUseCase } from '../../../application/use-cases/criar-tarefa.use-case';
import { ListarTarefasUseCase } from '../../../application/use-cases/listar-tarefas.use-case';
import { ConcluirTarefaUseCase } from '../../../application/use-cases/concluir-tarefa.use-case';

@Controller('tarefas')
export class TarefaController {
  constructor(
    private readonly enviarTarefaService: EnviarTarefaParaRevisaoUseCase,
    private readonly criarTarefaService: CriarTarefaUseCase,
    private readonly listarTarefaService: ListarTarefasUseCase,
    private readonly concluirTarefaService: ConcluirTarefaUseCase,
  ) {}

  @Patch(':id/revisao')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async enviarParaRevisao(@Param('id', ParseUUIDPipe) id: string) {
    return await this.enviarTarefaService.executar(id);
  }

  @Post()
  public async criar(@Body() dto: CriarTarefaDto) {
    return this.criarTarefaService.executar(dto);
  }

  @Get()
  public async listar() {
    return this.listarTarefaService.executar();
  }

  @Patch(':id/conclusao')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async concluir(@Param('id') id: string) {
    return this.concluirTarefaService.executar(id);
  }
}
