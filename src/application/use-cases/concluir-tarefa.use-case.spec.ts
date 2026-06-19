import { Tarefa } from '../../domain/entities/tarefa.entity';
import { ConcluirTarefaUseCase } from './concluir-tarefa.use-case';
import { CriarTarefaUseCase } from './criar-tarefa.use-case';

describe('ConcluirTarefaUseCase', () => {
  const mockRepository = {
    buscarPorId: jest.fn(),
    listarTodas: jest.fn(),
    salvar: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Deve alterar o status de uma tarefa para "CONCLUIDO"', async () => {
    const tarefaFake = new Tarefa('id-123', 'Teste', '');
    tarefaFake.iniciarTrabalho();
    tarefaFake.enviarParaRevisao();

    mockRepository.buscarPorId.mockResolvedValue(tarefaFake);

    const useCase = new ConcluirTarefaUseCase(mockRepository);

    await useCase.executar('id-123');
    expect(tarefaFake.getStatus()).toBe('CONCLUIDA');
    expect(mockRepository.buscarPorId).toHaveBeenCalledWith('id-123');
    expect(mockRepository.salvar).toHaveBeenCalledWith(tarefaFake);
  });

  it('Deve retornar erro se a tarefa não for encontrada', async () => {
    mockRepository.buscarPorId.mockResolvedValue(null);

    const useCase = new ConcluirTarefaUseCase(mockRepository);

    await expect(useCase.executar('id-123')).rejects.toThrow(
      `A tarefa com o ID id-123 não foi encontrada`,
    );

    expect(mockRepository.salvar).not.toHaveBeenCalled();
  });
});
