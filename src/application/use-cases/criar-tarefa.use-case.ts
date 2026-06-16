import { Tarefa } from '../../domain/entities/tarefa.entity';
import { TarefaRepositoryInterface } from '../../domain/ports/tarefa-repository.interface';
import * as crypto from 'crypto';

export class CriarTarefaUseCase {
  constructor(private readonly tarefaRepository: TarefaRepositoryInterface) {}

  async executar(input: {
    titulo: string;
    descricao?: string;
  }): Promise<Tarefa> {
    const id = crypto.randomUUID();

    const novaTarefa = new Tarefa(id, input.titulo, input.descricao || '');

    await this.tarefaRepository.salvar(novaTarefa);

    return novaTarefa;
  }
}
