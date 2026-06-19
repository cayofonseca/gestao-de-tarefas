import { Tarefa } from '../../domain/entities/tarefa.entity';
import { EnviarTarefaParaRevisaoUseCase } from './enviar-tarefa-para-revisao.use-case';

describe('EnviarTarefaParaRevisaoUseCase', () => {
  const mockRepository = {
    buscarPorId: jest.fn(),
    listarTodas: jest.fn(),
    salvar: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Deve enviar uma tarefa para revisão', async () => {
    const tarefaFake = new Tarefa('id-123', 'Teste', '');

    tarefaFake.iniciarTrabalho();

    mockRepository.buscarPorId.mockResolvedValue(tarefaFake);

    const useCase = new EnviarTarefaParaRevisaoUseCase(mockRepository);
    await useCase.executar('id-123');

    expect(tarefaFake.getStatus()).toBe('EM_REVISAO');
    expect(mockRepository.salvar).toHaveBeenCalledWith(tarefaFake);
  });

  it('Deve dar erro ao não encontrar o id', async () => {
    mockRepository.buscarPorId.mockResolvedValue(null);

    const useCase = new EnviarTarefaParaRevisaoUseCase(mockRepository);

    await expect(useCase.executar('id-123')).rejects.toThrow(
      'A tarefa com o ID id-123 não foi encontrada',
    );

    expect(mockRepository.buscarPorId).toHaveBeenCalledWith('id-123');
    expect(mockRepository.salvar).not.toHaveBeenCalled();
  });
});
