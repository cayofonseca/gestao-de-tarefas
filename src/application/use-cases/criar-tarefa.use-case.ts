import { Inject } from '@nestjs/common';
import { Tarefa } from '../../domain/entities/tarefa.entity';
import type { TarefaRepositoryInterface } from '../../domain/ports/tarefa-repository.interface';
import * as crypto from 'crypto';

export class CriarTarefaUseCase {
  constructor(
    @Inject('TarefaRepositoryInterface')
    private readonly tarefaRepository: TarefaRepositoryInterface,
  ) {}

  async executar(input: {
    titulo: string;
    descricao?: string;
    usuarioId: string;
  }): Promise<Tarefa> {
    const id = crypto.randomUUID();

    const novaTarefa = new Tarefa(
      id,
      input.titulo,
      input.descricao || '',
      input.usuarioId,
    );

    await this.tarefaRepository.salvar(novaTarefa);

    return novaTarefa;
  }
}
