export interface ITokenProvider {
  gerarToken(usuarioId: string, email: string, role: string): Promise<string>;
  gerarRefreshToken(id: string, email: string, role: string): Promise<string>;
  decodificarToken(token: string): Promise<any>;
}
