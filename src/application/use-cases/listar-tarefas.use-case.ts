import { Tarefa } from '../../domain/entities/tarefa.entity';
import { TarefaRepositoryInterface } from '../../domain/ports/tarefa-repository.interface';

export class ListarTarefasUseCase {
  constructor(private readonly tarefaRepository: TarefaRepositoryInterface) {}

  async executar(usuarioId: string): Promise<Tarefa[]> {
    const tarefas = await this.tarefaRepository.listarPorUsuarioId(usuarioId);

    return tarefas;
  }
}
