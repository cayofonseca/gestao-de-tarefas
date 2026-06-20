import { Injectable } from '@nestjs/common';
import type { IHashProvider } from '../../../domain/ports/hash-provider.port.interface';
import bcrypt from 'bcrypt';

@Injectable()
export class BcryptHashProvider implements IHashProvider {
  private readonly saltRound = 10;
  async comparar(senhaPlana: string, senhaHasheada: string): Promise<boolean> {
    return await bcrypt.compare(senhaPlana, senhaHasheada);
  }

  async gerarSenha(senhaPlana: string): Promise<string> {
    const salt = await bcrypt.genSalt(this.saltRound);
    const hash = await bcrypt.hash(senhaPlana, salt);

    return hash;
  }
}
