export interface ITokenProvider {
  gerarToken(usuarioId: string, email: string, role: string): Promise<string>;
}
