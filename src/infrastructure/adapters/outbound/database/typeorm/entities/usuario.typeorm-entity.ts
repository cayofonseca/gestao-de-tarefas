import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { TarefaTypeOrmEntity } from './tarefa.typeorm-entity';

@Entity('users')
export class UsuarioTypeOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', unique: true, nullable: false })
  email: string;

  @Column({ type: 'varchar', nullable: false })
  senha: string;

  @Column({ type: 'varchar', nullable: true })
  refreshToken: string;

  @OneToMany(() => TarefaTypeOrmEntity, (tarefa) => tarefa.usuario)
  tarefas: TarefaTypeOrmEntity[];
}
