import { Usuario } from '../../domain/entities/usuario.entity';
import { AutenticarUsuarioUseCase } from './autenticar-usuario.use-case';

describe('AutenticarUsuarioUseCase', () => {
  const mockUsuarioRepository = {
    buscarPorEmail: jest.fn(),
  };

  const mockHashProvider = {
    comparar: jest.fn(),
  };

  const mockTokenProvider = {
    gerarToken: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve retornar um token quando as credenciais forem válidas', async () => {
    const fakeUser = new Usuario('id-123', 'teste@email.com', '1234');
    mockUsuarioRepository.buscarPorEmail.mockResolvedValue({
      id: 'id-123',
      email: 'teste@email.com',
      senha: '1234',
    });
    mockHashProvider.comparar.mockResolvedValue(true);
    mockTokenProvider.gerarToken.mockReturnValue('meu-token-jwt');

    const useCase = new AutenticarUsuarioUseCase(
      mockUsuarioRepository,
      mockHashProvider,
      mockTokenProvider,
    );
  });
});
