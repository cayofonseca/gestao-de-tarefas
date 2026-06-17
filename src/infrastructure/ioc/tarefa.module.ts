import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TarefaTypeOrmEntity } from '../adapters/outbound/database/typeorm/entities/tarefa.typeorm-entity';
import { TarefaController } from '../adapters/entrypoints/tarefa.controller';
import { TarefaTypeOrmRepository } from '../adapters/outbound/database/typeorm/repositories/tarefa.typeorm-repository';
import { EnviarTarefaParaRevisaoUseCase } from '../../application/use-cases/enviar-tarefa-para-revisao.use-case';
import { CriarTarefaUseCase } from '../../application/use-cases/criar-tarefa.use-case';
import { ListarTarefasUseCase } from '../../application/use-cases/listar-tarefas.use-case';
import { ConcluirTarefaUseCase } from '../../application/use-cases/concluir-tarefa.use-case';

@Module({
  imports: [TypeOrmModule.forFeature([TarefaTypeOrmEntity])],
  controllers: [TarefaController],
  providers: [
    {
      provide: 'TarefaRepositoryInterface',
      useClass: TarefaTypeOrmRepository,
    },
    {
      provide: EnviarTarefaParaRevisaoUseCase,
      useFactory: (repo: TarefaTypeOrmRepository) => {
        return new EnviarTarefaParaRevisaoUseCase(repo);
      },
      inject: ['TarefaRepositoryInterface'],
    },
    {
      provide: CriarTarefaUseCase,
      useFactory: (repo: TarefaTypeOrmRepository) => {
        return new CriarTarefaUseCase(repo);
      },
      inject: ['TarefaRepositoryInterface'],
    },
    {
      provide: ListarTarefasUseCase,
      useFactory: (repo: TarefaTypeOrmRepository) => {
        return new ListarTarefasUseCase(repo);
      },
      inject: ['TarefaRepositoryInterface'],
    },
    {
      provide: ConcluirTarefaUseCase,
      useFactory: (repo: TarefaTypeOrmRepository) => {
        return new ConcluirTarefaUseCase(repo);
      },
      inject: ['TarefaRepositoryInterface'],
    },
  ],
})
export class TarefaModule {}
