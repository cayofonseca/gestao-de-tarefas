import { Module } from '@nestjs/common';
import { UsuarioController } from '../adapters/entrypoints/usuario.controller';
import { CriarUsuarioUseCase } from '../../application/use-cases/criar-usuario.use-case';
import { UsuarioTypeOrmRepository } from '../adapters/outbound/database/typeorm/repositories/usuario.typeorm-repository';
import { BcryptHashProvider } from '../adapters/cryptography/bcrypt-hash.adapter';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioTypeOrmEntity } from '../adapters/outbound/database/typeorm/entities/usuario.typeorm-entity';

@Module({
  imports: [TypeOrmModule.forFeature([UsuarioTypeOrmEntity])],
  controllers: [UsuarioController],
  providers: [
    CriarUsuarioUseCase,
    {
      provide: 'IUsuarioRepository',
      useClass: UsuarioTypeOrmRepository,
    },
    {
      provide: 'IHashProvider',
      useClass: BcryptHashProvider,
    },
  ],
})
export class UsuarioModule {}
