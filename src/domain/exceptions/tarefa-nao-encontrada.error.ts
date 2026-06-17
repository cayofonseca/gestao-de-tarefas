export class TarefaNaoEncontradaError extends Error {
  constructor(id: string) {
    super(`A tarefa com o ID ${id} não foi encontrada`);
    this.name = 'TarefaNaoEncontradaError';
  }
}
