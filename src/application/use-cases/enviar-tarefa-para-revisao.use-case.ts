import type { TarefaRepositoryInterface } from '../../domain/ports/tarefa-repository.interface';

export class EnviarTarefaParaRevisaoUseCase {
  constructor(private readonly tarefaRepository: TarefaRepositoryInterface) {}

  async executar(id: string): Promise<void> {
    const tarefa = await this.tarefaRepository.buscarPorId(id);

    if (!tarefa) {
      throw new Error('Tarefa não encontrada');
    }

    tarefa.enviarParaRevisao();

    await this.tarefaRepository.salvar(tarefa);
  }
}
