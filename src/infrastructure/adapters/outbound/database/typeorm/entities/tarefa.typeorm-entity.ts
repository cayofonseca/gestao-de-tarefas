import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UsuarioTypeOrmEntity } from './usuario.typeorm-entity';

@Entity('tarefas')
export class TarefaTypeOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descricao: string;

  @Column({ type: 'varchar', length: 14, default: 'A_FAZER' })
  status: string;

  @Column({ name: 'usuario_id' })
  usuarioId: string;

  @ManyToOne(() => UsuarioTypeOrmEntity, (usuario) => usuario.tarefas)
  @JoinColumn({ name: 'usuario_id' })
  usuario: UsuarioTypeOrmEntity;
}
