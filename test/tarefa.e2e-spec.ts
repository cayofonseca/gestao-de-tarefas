import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { TarefaModule } from '../src/infrastructure/ioc/tarefa.module';
import request from 'supertest';
import { TarefaTypeOrmEntity } from '../src/infrastructure/adapters/outbound/database/typeorm/entities/tarefa.typeorm-entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { GlobalExceptionFilter } from '../src/infrastructure/framework/filters/global-exception.filter';

describe('Tarefa E2E', () => {
  let app: INestApplication;
  const mockRepository = {
    salvar: jest.fn(),
  };

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [TarefaModule],
    })
      .overrideProvider('TarefaRepositoryInterface')
      .useValue(mockRepository)
      .overrideProvider(getRepositoryToken(TarefaTypeOrmEntity))
      .useValue({})
      .compile();

    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    app.useGlobalFilters(new GlobalExceptionFilter());
    await app.init();
  });

  it('/tarefas (POST) - Sucesso!', async () => {
    const response = await request(app.getHttpServer())
      .post('/tarefas')
      .send({ titulo: 'Teste' });

    expect(response.statusCode).toBe(201);
    expect(response.body.titulo).toBe('Teste');
    expect(response.body.id).toBeDefined();
  });

  it('/tarefas (POST) - Erro de Validação (Fail-Fast)', async () => {
    const response = await request(app.getHttpServer())
      .post('/tarefas')
      .send({});

    expect(response.statusCode).toBe(400);

    expect(response.body.message).toContain('O título é obrigatório');
  });
});
