import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioTypeOrmEntity } from '../adapters/outbound/database/typeorm/entities/usuario.typeorm-entity';
import { AutenticarUsuarioUseCase } from '../../application/use-cases/autenticar-usuario.use-case';
import { LocalStrategy } from '../http/auth/local.strategy';
import { BcryptHashProvider } from '../adapters/cryptography/bcrypt-hash.adapter';
import { JwtTokenAdapter } from '../adapters/auth/jwt-token.adapter';
import { AuthController } from '../adapters/entrypoints/auth.controller';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { UsuarioTypeOrmRepository } from '../adapters/outbound/database/typeorm/repositories/usuario.typeorm-repository';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    TypeOrmModule.forFeature([UsuarioTypeOrmEntity]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET'),
        signOptions: { expiresIn: configService.get('JWT_EXPIRES_IN') },
      }),
    }),
  ],
  providers: [
    AutenticarUsuarioUseCase,
    LocalStrategy,
    {
      provide: 'IUsuarioRepository',
      useClass: UsuarioTypeOrmRepository,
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
