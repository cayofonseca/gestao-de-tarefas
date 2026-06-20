import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioTypeOrmEntity } from '../adapters/outbound/database/typeorm/entities/usuario.typeorm-entity';
import { AutenticarUsuarioUseCase } from '../../application/use-cases/autenticar-usuario.use-case';
import { LocalStrategy } from '../http/auth/local.strategy';
import { BcryptHashProvider } from '../adapters/cryptography/bcrypt-hash.adapter';
import { JwtTokenAdapter } from '../adapters/auth/jwt-token.adapter';
import { AuthController } from '../adapters/entrypoints/auth.controller';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([UsuarioTypeOrmEntity])],
  providers: [
    AutenticarUsuarioUseCase,
    LocalStrategy,
    JwtService,
    {
      provide: 'IUserRepository',
      useClass: UsuarioTypeOrmEntity,
    },
    {
      provide: 'IHashProvider',
      useClass: BcryptHashProvider,
    },
    {
      provide: 'ITokenProvider',
      useClass: JwtTokenAdapter,
    },
  ],
  controllers: [AuthController],
})
export class AuthModule {}
