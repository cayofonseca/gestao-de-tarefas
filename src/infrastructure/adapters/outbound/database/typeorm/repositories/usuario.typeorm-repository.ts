import { Injectable } from '@nestjs/common';
import { IUsuarioRepository } from '../../../../../../domain/ports/usuario-repository.interface';
import { Usuario } from '../../../../../../domain/entities/usuario.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UsuarioTypeOrmEntity } from '../entities/usuario.typeorm-entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsuarioTypeOrmRepository implements IUsuarioRepository {
  constructor(
    @InjectRepository(UsuarioTypeOrmEntity)
    private readonly ormEntity: Repository<UsuarioTypeOrmEntity>,
  ) {}
  async buscarPorEmail(email: string): Promise<Usuario | null> {
    const databaseModel = await this.ormEntity.findOne({
      where: {
        email,
      },
    });

    if (!databaseModel) {
      return null;
    }

    const user = new Usuario(
      databaseModel.id,
      databaseModel.email,
      databaseModel.senha,
    );

    return user;
  }

  async salvar(usuario: Usuario): Promise<void> {
    const dataModel = {
      id: usuario.getId(),
      email: usuario.getEmail(),
      senha: usuario.getSenha(),
    };

    await this.ormEntity.save(dataModel);
  }
}
