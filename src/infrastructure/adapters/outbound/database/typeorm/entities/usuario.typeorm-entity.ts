import { Column, PrimaryGeneratedColumn } from 'typeorm';

export class UsuarioTypeOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', unique: true, nullable: false })
  email: string;

  @Column({ type: 'varchar', nullable: false })
  senha: string;
}
