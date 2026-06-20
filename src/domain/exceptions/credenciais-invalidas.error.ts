import { DomainError } from './domain.error';

export class CredenciaisInvalidasError extends DomainError {
  constructor() {
    super('Credenciais inválidas');
  }
}
