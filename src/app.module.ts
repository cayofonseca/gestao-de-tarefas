import { Module } from '@nestjs/common';
import { TarefaModule } from './infrastructure/ioc/tarefa.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './infrastructure/ioc/auth.module';
import { UsuarioModule } from './infrastructure/ioc/usuario.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 5,
        },
      ],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const port = configService.get('DB_PORT');
        const database = configService.get('DB_DATABASE');
        const host = configService.get('DB_HOST');
        const password = configService.get('DB_PASSWORD');
        const username = configService.get('DB_USERNAME');
        const type = configService.get('DB_TYPE');

        return {
          type,
          port,
          database,
          host,
          password,
          username,
          synchronize: true, //Em produção, vou mudar,
          autoLoadEntities: true,
        };
      },
    }),
    TarefaModule,
    AuthModule,
    UsuarioModule,
  ],
})
export class AppModule {}
