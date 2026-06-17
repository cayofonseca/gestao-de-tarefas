import { Tarefa } from './tarefa.entity';

describe('Tarefas', () => {
  it('Deve criar uma nova tarefa', () => {
    const tarefa = new Tarefa('123', 'Teste', '');

    expect(tarefa.getStatus()).toBe('A_FAZER');
  });

  it("Deve atualizar o status para 'EM_PROGRESSO'", () => {
    const tarefa = new Tarefa('123', 'Teste', '');
    tarefa.iniciarTrabalho();

    expect(tarefa.getStatus()).toBe('EM_PROGRESSO');
  });

  it("Deve lançar erro ao tentar enviar para revisão uma tarefa que não está em progresso'", () => {
    const tarefa = new Tarefa('123', 'Teste', '');

    expect(() => tarefa.enviarParaRevisao()).toThrow(
      'A tarefa deve estar em progresso para ir para revisão',
    );
  });
});
