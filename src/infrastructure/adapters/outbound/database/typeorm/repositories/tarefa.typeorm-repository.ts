import { Injectable } from '@nestjs/common';
import { TarefaRepositoryInterface } from '../../../../../../domain/ports/tarefa-repository.interface';
import { InjectRepository } from '@nestjs/typeorm';
import { TarefaTypeOrmEntity } from '../entities/tarefa.typeorm-entity';
import { Repository } from 'typeorm';
import {
  StatusTarefa,
  Tarefa,
} from '../../../../../../domain/entities/tarefa.entity';

@Injectable()
export class TarefaTypeOrmRepository implements TarefaRepositoryInterface {
  constructor(
    @InjectRepository(TarefaTypeOrmEntity)
    private readonly ormRepository: Repository<TarefaTypeOrmEntity>,
  ) {}

  async buscarPorId(id: string): Promise<Tarefa | null> {
    const databaseModel = await this.ormRepository.findOne({ where: { id } });

    if (!databaseModel) {
      return null;
    }

    return new Tarefa(
      databaseModel.id,
      databaseModel.titulo,
      databaseModel.descricao,
      databaseModel.usuarioId,
      databaseModel.status as StatusTarefa,
    );
  }

  async salvar(tarefa: Tarefa): Promise<void> {
    const dataModel = this.ormRepository.create({
      id: tarefa.getId(),
      titulo: tarefa.getTitulo(),
      descricao: tarefa.getDescricao(),
      status: tarefa.getStatus(),
      usuarioId: tarefa.getUsuarioId(),
    });

    await this.ormRepository.save(dataModel);
  }

  async listarPorUsuarioId(usuarioId: string): Promise<Tarefa[]> {
    const databaseModels = await this.ormRepository.find({
      where: { usuarioId },
    });

    return databaseModels.map((ormEntity) => {
      return new Tarefa(
        ormEntity.id,
        ormEntity.titulo,
        ormEntity.descricao,
        ormEntity.usuarioId,
        ormEntity.status as StatusTarefa,
      );
    });
  }
}
