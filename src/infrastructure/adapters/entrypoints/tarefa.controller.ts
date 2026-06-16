import {
  Controller,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
} from '@nestjs/common';
import { EnviarTarefaParaRevisaoUseCase } from '../../../application/use-cases/enviar-tarefa-para-revisao.use-case';

@Controller('tarefas')
export class TarefaController {
  constructor(
    private readonly enviarTarefaService: EnviarTarefaParaRevisaoUseCase,
  ) {}

  @Patch(':id/revisao')
  @HttpCode(HttpStatus.NO_CONTENT)
  public async enviarParaRevisao(@Param('id', ParseUUIDPipe) id: string) {
    return await this.enviarTarefaService.executar(id);
  }
}
