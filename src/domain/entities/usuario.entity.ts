export class Usuario {
  constructor(
    private readonly id: string,
    private readonly email: string,
    private readonly senha: string,
    private refreshTokenHash?: string,
  ) {}

  public getId() {
    return this.id;
  }

  public getEmail() {
    return this.email;
  }

  public getSenha() {
    return this.senha;
  }

  public getRefreshTokenHash(): string | undefined {
    return this.refreshTokenHash;
  }

  public setRefreshTokenHash(hash: string): void {
    this.refreshTokenHash = hash;
  }

  public removerRefreshToken(): void {
    this.refreshTokenHash = undefined;
  }
}
