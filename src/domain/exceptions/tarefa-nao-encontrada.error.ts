import { DomainError } from './domain.error';

export class TarefaNaoEncontrada extends DomainError {
  constructor(id: string) {
    super(`A tarefa com o ID ${id} não foi encontrada.`);
  }
}
