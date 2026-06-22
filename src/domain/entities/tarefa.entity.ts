export enum StatusTarefa {
  A_FAZER = 'A_FAZER',
  EM_PROGRESSO = 'EM_PROGRESSO',
  EM_REVISAO = 'EM_REVISAO',
  CONCLUIDA = 'CONCLUIDA',
}

export class Tarefa {
  constructor(
    private readonly id: string,
    private readonly titulo: string,
    private readonly descricao: string,
    private readonly usuarioId: string,
    private status: StatusTarefa = StatusTarefa.A_FAZER,
  ) {}

  public iniciarTrabalho(): void {
    if (this.status !== StatusTarefa.A_FAZER) {
      throw new Error('A tarefa deve estar a fazer para ser iniciada');
    }

    this.status = StatusTarefa.EM_PROGRESSO;
  }

  public enviarParaRevisao(): void {
    if (this.status !== StatusTarefa.EM_PROGRESSO) {
      throw new Error('A tarefa deve estar em progresso para ir para revisão');
    }

    this.status = StatusTarefa.EM_REVISAO;
  }

  public concluir(): void {
    if (this.status !== StatusTarefa.EM_REVISAO) {
      throw new Error(
        'A tarefa deve passar pela revisão antes de ser concluída.',
      );
    }

    this.status = StatusTarefa.CONCLUIDA;
  }

  public getStatus(): StatusTarefa {
    return this.status;
  }

  public getTitulo() {
    return this.titulo;
  }

  public getId() {
    return this.id;
  }

  public getDescricao() {
    return this.descricao;
  }

  public getUsuarioId() {
    return this.usuarioId;
  }
}
