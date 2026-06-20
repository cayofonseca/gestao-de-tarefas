import { DomainError } from './domain.error';

export class UsuarioExisteError extends DomainError {
  constructor() {
    super('E-mail já cadastrado');
  }
}
