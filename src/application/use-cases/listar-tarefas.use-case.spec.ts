import { Tarefa } from '../../domain/entities/tarefa.entity';
import { ListarTarefasUseCase } from './listar-tarefas.use-case';

describe('ListarTarefasUseCase', () => {
  const mockRepository = {
    listarTodas: jest.fn(),
    buscarPorId: jest.fn(),
    salvar: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve retornar a lista de todas as tarefas criadas', async () => {
    const tarefas = [
      { id: '123', titulo: 'Teste 1' },
      { id: '1234', titulo: 'Teste 2' },
    ];

    const tarefasFake = tarefas.map((tarefa) => {
      return new Tarefa(tarefa.id, tarefa.titulo, '');
    });

    mockRepository.listarTodas.mockResolvedValue(tarefasFake);

    const useCase = new ListarTarefasUseCase(mockRepository);

    const resultado = await useCase.executar();

    expect(resultado[0].getId).toBe('123');
    expect(resultado[0].getTitulo).toBe('Teste 1');
    expect(resultado[1].getId).toBe('1234');
    expect(resultado[1].getTitulo).toBe('Teste 2');
    expect(mockRepository.listarTodas).toHaveBeenCalledTimes(1);
  });
});
