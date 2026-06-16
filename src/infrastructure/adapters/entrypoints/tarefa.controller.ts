import {
  Body,
  Controller,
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

@Controller('tarefas')
export class TarefaController {
  constructor(
    private readonly enviarTarefaService: EnviarTarefaParaRevisaoUseCase,
    private readonly criarTarefaService: CriarTarefaUseCase,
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
}
