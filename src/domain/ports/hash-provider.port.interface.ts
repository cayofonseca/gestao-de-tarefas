export interface IHashProvider {
  comparar(senhaPlana: string, senhaHasheada: string): Promise<boolean>;
  gerarSenha(senhaPlana: string): Promise<string>;
}
