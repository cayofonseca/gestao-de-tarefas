export class Usuario {
  constructor(
    private readonly id: string,
    private readonly email: string,
    private readonly senha: string,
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
}
