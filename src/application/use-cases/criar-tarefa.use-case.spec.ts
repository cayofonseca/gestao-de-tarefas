import { CriarTarefaUseCase } from './criar-tarefa.use-case';

describe('CriarTarefaUseCase', () => {
  const mockRepository = {
    salvar: jest.fn(),
    buscarPorId: jest.fn(),
    listarTodas: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Deve criar uma tarefa com sucesso e chamar o repositório', async () => {
    const useCase = new CriarTarefaUseCase(mockRepository);

    const result = await useCase.executar({ titulo: 'Teste' });

    expect(result.getTitulo).toBe('Teste');
    expect(result.getId).toBeDefined();
    expect(result.getStatus()).toBe('A_FAZER');
    expect(mockRepository.salvar).toHaveBeenCalledTimes(1);
  });
});
