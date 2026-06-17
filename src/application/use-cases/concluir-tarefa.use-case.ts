import { TarefaNaoEncontradaError } from '../../domain/exceptions/tarefa-nao-encontrada.error';
import { TarefaRepositoryInterface } from '../../domain/ports/tarefa-repository.interface';

export class ConcluirTarefaUseCase {
  constructor(private readonly tarefaRepository: TarefaRepositoryInterface) {}

  async executar(id: string): Promise<void> {
    const tarefa = await this.tarefaRepository.buscarPorId(id);

    if (!tarefa) {
      throw new TarefaNaoEncontradaError(id);
    }

    tarefa.concluir();

    await this.tarefaRepository.salvar(tarefa);
  }
}
