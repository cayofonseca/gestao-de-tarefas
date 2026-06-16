import { Module } from '@nestjs/common';
import { TarefaModule } from './infrastructure/ioc/tarefa.module';

@Module({
  imports: [TarefaModule],
})
export class AppModule {}
